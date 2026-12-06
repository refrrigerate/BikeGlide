import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { statusOf, fmtDate, inr } from '../data';

export default function Bookings() {
  const { user, myBookings, cancelBooking, toast } = useApp();
  const [tab, setTab] = useState('all');
  const rows = useMemo(() => myBookings.map((b) => ({ ...b, status: statusOf(b) })), [myBookings]);
  const count = (s) => rows.filter((r) => s === 'all' || r.status === s).length;
  const shown = rows.filter((r) => tab === 'all' || r.status === tab);
  const spent = rows.reduce((a, b) => a + b.total, 0);
  const copy = async (id) => { try { await navigator.clipboard.writeText(id); toast('Booking ID copied.'); } catch { toast('Could not copy. Select the ID manually.', 'err'); } };

  return (
    <>
      <section className="page-hero"><h1>My bookings</h1><p>Signed in as {user.name} ({user.email})</p></section>
      <div className="container narrow section-tight">
        <div className="kpis">
          <div><b>{rows.length}</b><span>Total bookings</span></div>
          <div><b>{count('upcoming') + count('active')}</b><span>Upcoming or active</span></div>
          <div><b>{inr(spent)}</b><span>Total spent</span></div>
        </div>
        <div className="between"><div><h2>Booking history</h2><p className="muted">Upcoming bookings can be cancelled for free.</p></div><Link to="/bikes" className="btn btn-primary">+ New booking</Link></div>
        <div className="tabs sm" role="tablist">{['all', 'upcoming', 'active', 'completed'].map((t) => (<button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}<i>{count(t)}</i></button>))}</div>
        {shown.length === 0 && <div className="empty"><h3>No {tab === 'all' ? '' : tab + ' '}bookings yet</h3><p>Pick a bike and your booking will show up here.</p><Link to="/bikes" className="btn btn-primary">Browse bikes</Link></div>}
        {shown.map((b) => (
          <article key={b.id} className={'booking ' + b.status}>
            <header><h3>{b.bikeName}</h3><span className={'chip ' + b.status}>{b.status}</span></header>
            <dl>
              <div><dt>Booking ID</dt><dd>{b.id} <button className="link-btn" onClick={() => copy(b.id)}>Copy</button></dd></div>
              <div><dt>City</dt><dd>{b.city}</dd></div>
              <div><dt>Dates</dt><dd>{fmtDate(b.start)} – {fmtDate(b.end)}</dd></div>
              <div><dt>Total ({b.days} day{b.days > 1 ? 's' : ''})</dt><dd>{inr(b.total)}</dd></div>
            </dl>
            {b.status === 'upcoming' && <button className="btn btn-ghost sm" onClick={() => cancelBooking(b.id)}>Cancel booking</button>}
          </article>))}
      </div>
    </>
  );
}
