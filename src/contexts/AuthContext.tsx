import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { signInWithGoogleViaBridge } from '../lib/authBridge';

const MAX_FAVORITES = 20;
const LOCAL_FAVS_KEY = 'phuc-store-favorites';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  favoriteAppIds: string[];
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  favoriteAppIds: string[];
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (displayName: string, email: string, password: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  logout: () => Promise<void>;
  toggleFavorite: (appId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadLocalFavorites(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_FAVS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === 'string').slice(0, MAX_FAVORITES)
      : [];
  } catch {
    return [];
  }
}

function saveLocalFavorites(ids: string[]) {
  try {
    localStorage.setItem(LOCAL_FAVS_KEY, JSON.stringify(ids.slice(0, MAX_FAVORITES)));
  } catch {
    // Ignore storage quota errors
  }
}

function sanitizeDisplayName(raw: string | null | undefined, fallbackEmail: string | null | undefined): string {
  const cleaned = (raw ?? '').trim().slice(0, 80);
  if (cleaned.length > 0) return cleaned;
  const emailPrefix = (fallbackEmail ?? '').split('@')[0]?.trim().slice(0, 80);
  return emailPrefix && emailPrefix.length > 0 ? emailPrefix : 'Thành viên';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [favoriteAppIds, setFavoriteAppIds] = useState<string[]>(loadLocalFavorites);

  const syncVerifiedUserProfile = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified) {
      setProfile({
        uid: firebaseUser.uid,
        displayName: sanitizeDisplayName(firebaseUser.displayName, firebaseUser.email),
        email: (firebaseUser.email ?? '').slice(0, 160),
        photoURL: firebaseUser.photoURL?.slice(0, 500) || undefined,
        favoriteAppIds: loadLocalFavorites(),
      });
      return;
    }

    const path = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const data = snap.data() as Partial<UserProfile>;
        const favs = Array.isArray(data.favoriteAppIds)
          ? data.favoriteAppIds.filter((id): id is string => typeof id === 'string').slice(0, MAX_FAVORITES)
          : [];
        setProfile({
          uid: firebaseUser.uid,
          displayName: sanitizeDisplayName(data.displayName ?? firebaseUser.displayName, firebaseUser.email),
          email: (data.email ?? firebaseUser.email ?? '').slice(0, 160),
          photoURL: (data.photoURL ?? firebaseUser.photoURL ?? undefined)?.slice(0, 500),
          favoriteAppIds: favs,
        });
        setFavoriteAppIds(favs);
        saveLocalFavorites(favs);
      } else {
        const initialFavs = loadLocalFavorites();
        const displayName = sanitizeDisplayName(firebaseUser.displayName, firebaseUser.email);
        const email = (firebaseUser.email ?? '').slice(0, 160);
        const photoURL = firebaseUser.photoURL?.slice(0, 500) ?? '';
        const payload: Record<string, unknown> = {
          uid: firebaseUser.uid,
          displayName,
          email,
          favoriteAppIds: initialFavs,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (photoURL) {
          payload.photoURL = photoURL;
        }
        try {
          await setDoc(userRef, payload);
        } catch (writeErr) {
          handleFirestoreError(writeErr, OperationType.CREATE, path);
        }
        setProfile({
          uid: firebaseUser.uid,
          displayName,
          email,
          photoURL: photoURL || undefined,
          favoriteAppIds: initialFavs,
        });
      }
    } catch (error) {
      if (error instanceof Error && error.message.startsWith('{')) {
        console.error(error.message);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          await syncVerifiedUserProfile(nextUser);
        } catch {
          // Keep user signed in with local fallback profile if sync fails
          setProfile({
            uid: nextUser.uid,
            displayName: sanitizeDisplayName(nextUser.displayName, nextUser.email),
            email: (nextUser.email ?? '').slice(0, 160),
            photoURL: nextUser.photoURL?.slice(0, 500) || undefined,
            favoriteAppIds: loadLocalFavorites(),
          });
        }
      } else {
        setProfile(null);
        setFavoriteAppIds(loadLocalFavorites());
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [syncVerifiedUserProfile]);

  const signInWithGoogle = useCallback(async () => {
    const loginViaBridge = async () => {
      const bridgeResult = await signInWithGoogleViaBridge();
      const credential = GoogleAuthProvider.credential(
        bridgeResult.idToken,
        bridgeResult.accessToken
      );
      await signInWithCredential(auth, credential);
    };

    if (
      typeof window !== 'undefined' &&
      window.location.hostname === 'phucstoreofweb.vun822680-5e9.workers.dev'
    ) {
      await loginViaBridge();
      return;
    }

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === 'auth/unauthorized-domain') {
        await loginViaBridge();
        return;
      }
      throw error;
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const signUpWithEmail = useCallback(
    async (displayName: string, email: string, password: string) => {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const cleanName = sanitizeDisplayName(displayName, email);
      await updateProfile(cred.user, { displayName: cleanName });
      try {
        await sendEmailVerification(cred.user);
      } catch {
        // Ignore verification email rate limit failures silently
      }
      setUser(cred.user);
      setProfile({
        uid: cred.user.uid,
        displayName: cleanName,
        email: (cred.user.email ?? email).trim().slice(0, 160),
        favoriteAppIds: loadLocalFavorites(),
      });
    },
    []
  );

  const resendVerification = useCallback(async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const toggleFavorite = useCallback(
    async (appId: string) => {
      const current = favoriteAppIds;
      const exists = current.includes(appId);
      const next = exists
        ? current.filter((id) => id !== appId)
        : [...current, appId].slice(0, MAX_FAVORITES);

      setFavoriteAppIds(next);
      saveLocalFavorites(next);

      if (user && user.emailVerified) {
        const path = `users/${user.uid}`;
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            favoriteAppIds: next,
            updatedAt: serverTimestamp(),
          });
          setProfile((prev) => (prev ? { ...prev, favoriteAppIds: next } : prev));
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, path);
        }
      }
    },
    [favoriteAppIds, user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      authReady,
      favoriteAppIds,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      resendVerification,
      logout,
      toggleFavorite,
    }),
    [
      user,
      profile,
      authReady,
      favoriteAppIds,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      resendVerification,
      logout,
      toggleFavorite,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
