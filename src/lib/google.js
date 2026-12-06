// Google sign-in (Google Identity Services, popup flow).
// The project's OAuth Web client ID is below. It is public by design (it ships in the page), not a secret.
// VITE_GOOGLE_CLIENT_ID in .env overrides it. Set VITE_GOOGLE_CLIENT_ID=demo to use the demo account picker instead.
const DEFAULT_CLIENT_ID = '453096410101-02b5r08l0ier4t972q823niir57ejtd9.apps.googleusercontent.com';
const envClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_ID = envClientId === 'demo' ? '' : (envClientId || DEFAULT_CLIENT_ID);
export const hasRealGoogle = Boolean(GOOGLE_CLIENT_ID);

let loader = null;
export function preloadGoogle() {
  if (!hasRealGoogle) return Promise.resolve();
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = resolve;
    s.onerror = () => { loader = null; reject(new Error('Could not load Google. Check your internet connection.')); };
    document.head.appendChild(s);
  });
  return loader;
}

// Opens the Google popup. Call it straight from a click handler (popup blockers).
export function googleSignIn() {
  return new Promise((resolve, reject) => {
    if (!window.google?.accounts?.oauth2) return reject(new Error('Google is still loading. Please try again in a moment.'));
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      callback: async (resp) => {
        if (resp.error) return reject(new Error('Google sign-in failed. Please try again.'));
        try {
          const r = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${resp.access_token}` } });
          if (!r.ok) throw new Error();
          const p = await r.json();
          resolve({ name: p.name || p.email.split('@')[0], email: p.email.toLowerCase(), picture: p.picture });
        } catch { reject(new Error('Could not read your Google profile. Please try again.')); }
      },
      error_callback: (e) => reject(new Error(e?.type === 'popup_closed' ? 'Google sign-in was cancelled.' : 'Google sign-in failed. Allow pop-ups and try again.')),
    });
    client.requestAccessToken();
  });
}
