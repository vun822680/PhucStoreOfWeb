import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@supabase/supabase-js';
import {
  fetchEnabledAuthProviders,
  isSupabaseConfigured,
  supabase,
} from '../lib/supabase';

const MAX_FAVORITES = 20;
const LOCAL_FAVS_KEY = 'phuc-store-favorites';

export interface AuthUser {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  emailVerified: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  favoriteAppIds: string[];
}

export interface SignUpResult {
  needsEmailVerification: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  profile: UserProfile | null;
  authReady: boolean;
  isConfigured: boolean;
  googleEnabled: boolean;
  favoriteAppIds: string[];
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    displayName: string,
    email: string,
    password: string
  ) => Promise<SignUpResult>;
  resendVerification: () => Promise<void>;
  updateDisplayName: (nextName: string) => Promise<void>;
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

function sanitizeDisplayName(
  raw: string | null | undefined,
  fallbackEmail: string | null | undefined
): string {
  const cleaned = (raw ?? '').trim().slice(0, 80);
  if (cleaned.length > 0) return cleaned;
  const emailPrefix = (fallbackEmail ?? '').split('@')[0]?.trim().slice(0, 80);
  return emailPrefix && emailPrefix.length > 0 ? emailPrefix : 'Thành viên';
}

function mapSupabaseUser(sbUser: User): AuthUser {
  const meta = (sbUser.user_metadata ?? {}) as Record<string, unknown>;
  const rawName =
    typeof meta.display_name === 'string'
      ? meta.display_name
      : typeof meta.full_name === 'string'
        ? meta.full_name
        : typeof meta.name === 'string'
          ? meta.name
          : '';
  const rawAvatar =
    typeof meta.avatar_url === 'string'
      ? meta.avatar_url
      : typeof meta.picture === 'string'
        ? meta.picture
        : '';

  return {
    uid: sbUser.id,
    displayName: sanitizeDisplayName(rawName, sbUser.email),
    email: (sbUser.email ?? '').slice(0, 160),
    photoURL: rawAvatar ? rawAvatar.slice(0, 500) : undefined,
    emailVerified: Boolean(sbUser.email_confirmed_at || sbUser.confirmed_at),
  };
}

function createNotConfiguredError(): Error {
  return Object.assign(
    new Error(
      'Chưa cấu hình Supabase. Hãy điền VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY để bật đăng nhập và đồng bộ.'
    ),
    { code: 'supabase/not-configured' }
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [favoriteAppIds, setFavoriteAppIds] = useState<string[]>(loadLocalFavorites);

  const syncUserProfile = useCallback(async (authUser: AuthUser) => {
    if (!supabase) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, display_name, email, avatar_url, favorite_app_ids')
        .eq('id', authUser.uid)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const favs = Array.isArray(data.favorite_app_ids)
          ? data.favorite_app_ids
              .filter((id: unknown): id is string => typeof id === 'string')
              .slice(0, MAX_FAVORITES)
          : [];
        setProfile({
          uid: authUser.uid,
          displayName: sanitizeDisplayName(data.display_name ?? authUser.displayName, authUser.email),
          email: (data.email ?? authUser.email).slice(0, 160),
          photoURL: (data.avatar_url ?? authUser.photoURL ?? undefined)?.slice(0, 500),
          favoriteAppIds: favs,
        });
        setFavoriteAppIds(favs);
        saveLocalFavorites(favs);
      } else {
        const initialFavs = loadLocalFavorites();
        const { error: upsertErr } = await supabase.from('profiles').upsert({
          id: authUser.uid,
          display_name: authUser.displayName,
          email: authUser.email,
          avatar_url: authUser.photoURL ?? null,
          favorite_app_ids: initialFavs,
        });
        if (upsertErr) throw upsertErr;

        setProfile({
          uid: authUser.uid,
          displayName: authUser.displayName,
          email: authUser.email,
          photoURL: authUser.photoURL,
          favoriteAppIds: initialFavs,
        });
      }
    } catch (error) {
      console.error('Supabase profile sync failed:', error);
      setProfile({
        uid: authUser.uid,
        displayName: authUser.displayName,
        email: authUser.email,
        photoURL: authUser.photoURL,
        favoriteAppIds: loadLocalFavorites(),
      });
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    let active = true;

    const applySessionUser = async (sbUser: User | null) => {
      if (!active) return;
      if (sbUser) {
        const mapped = mapSupabaseUser(sbUser);
        setUser(mapped);
        await syncUserProfile(mapped);
      } else {
        setUser(null);
        setProfile(null);
        setFavoriteAppIds(loadLocalFavorites());
      }
      if (active) setAuthReady(true);
    };

    void fetchEnabledAuthProviders().then((providers) => {
      if (active) setGoogleEnabled(providers.google);
    });

    void supabase.auth
      .getSession()
      .then(({ data }) => applySessionUser(data.session?.user ?? null))
      .catch(() => {
        if (active) setAuthReady(true);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      void applySessionUser(session?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [syncUserProfile]);

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) throw createNotConfiguredError();
    if (!googleEnabled) {
      throw Object.assign(
        new Error(
          'Đăng nhập Google hiện chưa được bật trên Supabase. Vui lòng đăng nhập hoặc tạo tài khoản bằng Email & Mật khẩu.'
        ),
        { code: 'unsupported_provider' }
      );
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    });
    if (error) throw error;
  }, [googleEnabled]);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      if (!supabase) throw createNotConfiguredError();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      if (data.user) {
        const mapped = mapSupabaseUser(data.user);
        setUser(mapped);
        setAuthReady(true);
        void syncUserProfile(mapped);
      }
    },
    [syncUserProfile]
  );

  const signUpWithEmail = useCallback(
    async (displayName: string, email: string, password: string): Promise<SignUpResult> => {
      if (!supabase) throw createNotConfiguredError();
      const cleanName = sanitizeDisplayName(displayName, email);
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            display_name: cleanName,
            full_name: cleanName,
          },
          emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
        },
      });
      if (error) throw error;

      if (data.session?.user) {
        const mapped = mapSupabaseUser(data.session.user);
        setUser(mapped);
        setAuthReady(true);
        void syncUserProfile(mapped);
      }

      return {
        needsEmailVerification: !data.session,
      };
    },
    [syncUserProfile]
  );

  const resendVerification = useCallback(async () => {
    if (!supabase || !user || user.emailVerified || !user.email) return;
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: user.email,
      options: {
        emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    });
    if (error) throw error;
  }, [user]);

  const updateDisplayName = useCallback(
    async (nextName: string) => {
      if (!supabase || !user) return;
      const cleanName = sanitizeDisplayName(nextName, user.email);
      const { error: authErr } = await supabase.auth.updateUser({
        data: { display_name: cleanName, full_name: cleanName },
      });
      if (authErr) throw authErr;

      const { error: profileErr } = await supabase.from('profiles').upsert({
        id: user.uid,
        display_name: cleanName,
        email: profile?.email ?? user.email,
        avatar_url: profile?.photoURL ?? user.photoURL ?? null,
        favorite_app_ids: favoriteAppIds,
      });
      if (profileErr) throw profileErr;

      setUser((prev) => (prev ? { ...prev, displayName: cleanName } : prev));
      setProfile((prev) =>
        prev
          ? { ...prev, displayName: cleanName }
          : {
              uid: user.uid,
              displayName: cleanName,
              email: user.email,
              photoURL: user.photoURL,
              favoriteAppIds,
            }
      );
    },
    [favoriteAppIds, profile, user]
  );

  const logout = useCallback(async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const toggleFavorite = useCallback(
    async (appId: string) => {
      const exists = favoriteAppIds.includes(appId);
      const next = exists
        ? favoriteAppIds.filter((id) => id !== appId)
        : [...favoriteAppIds, appId].slice(0, MAX_FAVORITES);

      setFavoriteAppIds(next);
      saveLocalFavorites(next);

      if (supabase && user) {
        try {
          const { error } = await supabase.from('profiles').upsert({
            id: user.uid,
            display_name: profile?.displayName ?? user.displayName,
            email: profile?.email ?? user.email,
            avatar_url: profile?.photoURL ?? user.photoURL ?? null,
            favorite_app_ids: next,
          });
          if (error) throw error;
          setProfile((prev) => (prev ? { ...prev, favoriteAppIds: next } : prev));
        } catch (error) {
          console.error('Failed to update favorites in Supabase:', error);
        }
      }
    },
    [favoriteAppIds, profile, user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      authReady,
      isConfigured: isSupabaseConfigured,
      googleEnabled,
      favoriteAppIds,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      resendVerification,
      updateDisplayName,
      logout,
      toggleFavorite,
    }),
    [
      user,
      profile,
      authReady,
      googleEnabled,
      favoriteAppIds,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      resendVerification,
      updateDisplayName,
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
