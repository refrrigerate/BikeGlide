import { useState, useEffect } from 'react';
export default function ScrollTop() {
  const [y, setY] = useState(0);
  useEffect(() => { const f = () => setY(window.scrollY); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  return (<>
    <div className="progress" style={{ width: h > 0 ? (y / h) * 100 + '%' : 0 }} />
    {y > 400 && <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
  </>);
}
