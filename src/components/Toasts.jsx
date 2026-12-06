import { useApp } from '../context/AppContext';
export default function Toasts() {
  const { toasts, dismiss } = useApp();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (<div key={t.id} className={'toast ' + t.type}><span>{t.type === 'err' ? '!' : '✓'}</span>{t.msg}<button aria-label="Dismiss" onClick={() => dismiss(t.id)}>✕</button></div>))}
    </div>
  );
}
