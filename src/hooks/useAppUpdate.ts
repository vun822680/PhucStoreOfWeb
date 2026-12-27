import { useCallback, useEffect, useRef, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

const CHECK_INTERVAL_MS = 30 * 60 * 1000;

function formatTimeNow(): string {
  return new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function useAppUpdate() {
  const [isChecking, setIsChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState<string | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        registrationRef.current = registration;
      }
    },
    onRegisterError(error) {
      console.error('Service worker registration failed:', error);
    },
  });

  // Reset banner dismissal whenever a fresh update arrives
  useEffect(() => {
    if (needRefresh) {
      setBannerDismissed(false);
    }
  }, [needRefresh]);

  const checkForUpdate = useCallback(async () => {
    setIsChecking(true);
    try {
      const reg = registrationRef.current;
      if (reg) {
        await reg.update();
        if (reg.waiting) {
          setNeedRefresh(true);
        }
      }
      await new Promise((resolve) => window.setTimeout(resolve, 650));
    } catch {
      // Ignore transient network errors when checking offline
    } finally {
      setLastChecked(formatTimeNow());
      setIsChecking(false);
    }
  }, [setNeedRefresh]);

  // Periodically check for updates and when returning to the tab
  useEffect(() => {
    const runQuietCheck = () => {
      const reg = registrationRef.current;
      if (reg) {
        void reg.update().catch(() => {});
      }
    };

    const interval = window.setInterval(runQuietCheck, CHECK_INTERVAL_MS);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        runQuietCheck();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const applyUpdate = useCallback(async () => {
    await updateServiceWorker(true);
  }, [updateServiceWorker]);

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
  }, []);

  const dismissOfflineReady = useCallback(() => {
    setOfflineReady(false);
  }, [setOfflineReady]);

  return {
    hasUpdate: needRefresh,
    showUpdateBanner: needRefresh && !bannerDismissed,
    offlineReady,
    isChecking,
    lastChecked,
    checkForUpdate,
    applyUpdate,
    dismissBanner,
    dismissOfflineReady,
  };
}
