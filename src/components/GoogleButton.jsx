import { useEffect, useState } from 'react';
import Modal from './Modal';
import Field from './Field';
import { hasRealGoogle, preloadGoogle, googleSignIn } from '../lib/google';

export const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

// "Continue with Google". Real popup when VITE_GOOGLE_CLIENT_ID is set, otherwise a demo account picker.
export default function GoogleButton({ label, onProfile, onError }) {
  const [demo, setDemo] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { preloadGoogle().catch(() => {}); }, []);

  const click = async () => {
    onError('');
    if (!hasRealGoogle) return setDemo(true);
    setBusy(true);
    try { onProfile(await googleSignIn()); } catch (e) { onError(e.message); } finally { setBusy(false); }
  };

  return (
    <>
      <button type="button" className="google-btn" onClick={click} disabled={busy}><GoogleLogo /><span>{busy ? 'Opening Google…' : label}</span></button>
      {demo && <DemoPicker onClose={() => setDemo(false)} onPick={(p) => { setDemo(false); onProfile(p); }} />}
    </>
  );
}

function DemoPicker({ onClose, onPick }) {
  const [v, setV] = useState({ name: '', email: '' });
  const [err, setErr] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (v.name.trim().length < 2) x.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email.';
    setErr(x);
    if (!Object.keys(x).length) onPick({ name: v.name.trim(), email: v.email.trim().toLowerCase() });
  };
  return (
    <Modal title="Choose a Google account" subtitle="Demo mode: no real Google login is used." onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Field label="Name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={err.name} placeholder="Your name" />
        <Field label="Gmail address" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={err.email} placeholder="you@gmail.com" />
        <button className="btn btn-primary block">Continue</button>
        <p className="muted tiny">To use real Google accounts, add <code>VITE_GOOGLE_CLIENT_ID</code> to a <code>.env</code> file (see README).</p>
      </form>
    </Modal>
  );
}
