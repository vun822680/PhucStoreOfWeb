export const DEFAULT_AUTH_BRIDGE_URL =
  import.meta.env.VITE_AUTH_BRIDGE_URL ||
  'https://gen-lang-client-0401052072.firebaseapp.com/auth-bridge.html';

export const AUTHORIZED_BRIDGE_CANDIDATES = [
  {
    label: 'gen-lang-client-0401052072.firebaseapp.com',
    url: 'https://gen-lang-client-0401052072.firebaseapp.com/auth-bridge.html',
  },
  {
    label: 'vun822680.github.io',
    url: 'https://vun822680.github.io/auth-bridge.html',
  },
  {
    label: 'web-hub.vun822680-5e9.workers.dev',
    url: 'https://web-hub.vun822680-5e9.workers.dev/auth-bridge.html',
  },
  {
    label: 'best-web.vun822680-5e9.workers.dev',
    url: 'https://best-web.vun822680-5e9.workers.dev/auth-bridge.html',
  },
  {
    label: 'my-code-lab.vun822680-5e9.workers.dev',
    url: 'https://my-code-lab.vun822680-5e9.workers.dev/auth-bridge.html',
  },
  {
    label: 'tank-ai-code-arena.vun822680-5e9.workers.dev',
    url: 'https://tank-ai-code-arena.vun822680-5e9.workers.dev/auth-bridge.html',
  },
];

export interface BridgeAuthResult {
  idToken: string;
  accessToken?: string;
}

function createNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '');
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now()}${Math.random().toString(16).slice(2)}`.padEnd(24, '0');
}

export function signInWithGoogleViaBridge(
  bridgeUrl: string = DEFAULT_AUTH_BRIDGE_URL
): Promise<BridgeAuthResult> {
  return new Promise((resolve, reject) => {
    let parsedBridge: URL;
    try {
      parsedBridge = new URL(bridgeUrl);
    } catch {
      reject(
        Object.assign(new Error('Đường dẫn cầu nối đăng nhập không hợp lệ.'), {
          code: 'auth/bridge-invalid-url',
        })
      );
      return;
    }

    const expectedBridgeOrigin = parsedBridge.origin;
    const nonce = createNonce();
    parsedBridge.searchParams.set('origin', window.location.origin);
    parsedBridge.searchParams.set('nonce', nonce);

    const width = 460;
    const height = 560;
    const left = Math.max(0, window.screenX + (window.outerWidth - width) / 2);
    const top = Math.max(0, window.screenY + (window.outerHeight - height) / 2);

    const popup = window.open(
      parsedBridge.toString(),
      'phucstore_google_bridge',
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );

    if (!popup) {
      reject(
        Object.assign(new Error('Trình duyệt đã chặn cửa sổ bật lên.'), {
          code: 'auth/popup-blocked',
        })
      );
      return;
    }

    let settled = false;
    const cleanup = () => {
      window.removeEventListener('message', handleMessage);
      window.clearInterval(closeTimer);
      window.clearTimeout(timeoutTimer);
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== expectedBridgeOrigin) return;
      const data = event.data as {
        type?: string;
        nonce?: string;
        idToken?: string;
        accessToken?: string;
        code?: string;
        message?: string;
      } | null;

      if (!data || typeof data !== 'object' || data.nonce !== nonce) return;

      if (data.type === 'PHUCSTORE_GOOGLE_AUTH_RESULT' && typeof data.idToken === 'string' && data.idToken) {
        settled = true;
        cleanup();
        resolve({ idToken: data.idToken, accessToken: data.accessToken });
      } else if (data.type === 'PHUCSTORE_GOOGLE_AUTH_ERROR') {
        settled = true;
        cleanup();
        reject(
          Object.assign(new Error(data.message || 'Đăng nhập Google qua cầu nối thất bại.'), {
            code: data.code || 'auth/bridge-failed',
          })
        );
      }
    };

    const closeTimer = window.setInterval(() => {
      if (popup.closed && !settled) {
        settled = true;
        cleanup();
        reject(
          Object.assign(new Error('Cửa sổ đăng nhập đã đóng trước khi hoàn tất.'), {
            code: 'auth/bridge-closed',
          })
        );
      }
    }, 500);

    const timeoutTimer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        cleanup();
        try {
          popup.close();
        } catch {
          // Ignore close error
        }
        reject(
          Object.assign(new Error('Hết thời gian chờ đăng nhập qua cầu nối.'), {
            code: 'auth/bridge-timeout',
          })
        );
      }
    }, 180_000);

    window.addEventListener('message', handleMessage);
  });
}
