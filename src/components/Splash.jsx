import { useState, useEffect } from 'react';
// Shows once per browser session, auto-closes, can be skipped with Escape or the button.
export default function Splash() {
  const [show, setShow] = useState(() => !sessionStorage.getItem('bg_splash'));
  useEffect(() => {
    if (!show) return;
    const close = () => { sessionStorage.setItem('bg_splash', '1'); setShow(false); };
    const t = setTimeout(close, 2200);
    const key = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    window.__closeSplash = close;
    return () => { clearTimeout(t); window.removeEventListener('keydown', key); };
  }, [show]);
  if (!show) return null;
  return (
    <div className="splash" role="status"><div className="splash-in">
      <h1>Bike<b>Glide</b></h1><div className="road"><span className="rider">🏍</span></div>
      <button className="link-btn" onClick={() => window.__closeSplash()}>Skip</button></div></div>
  );
}
