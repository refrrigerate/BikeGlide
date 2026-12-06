import { useEffect, useRef, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useApp } from '../context/AppContext';
import useForm from '../hooks/useForm';
import Field from './Field';
import { todayISO, addDays, daysBetween, inr, DEPOSIT } from '../data';

export default function BookingModal({ bike, onClose }) {
  const { user, addBooking, toast } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const first = useRef(null);
  const form = useForm(
    { city: bike.cities.includes(user?.city) ? user.city : bike.cities[0], start: addDays(todayISO(), 1), end: addDays(todayISO(), 3) },
    (v) => { const e = {}; if (v.start < todayISO()) e.start = 'Pick today or a later date.'; if (v.end < v.start) e.end = 'Return date must be after pick-up.'; return e; }
  );
  const { values } = form;
  const price = useMemo(() => {
    const days = daysBetween(values.start, values.end);
    const sub = days * bike.price, insurance = Math.round(sub * 0.05);
    return { days, sub, insurance, total: sub + insurance + DEPOSIT };
  }, [values.start, values.end, bike.price]);

  useEffect(() => {
    first.current?.focus();
    const key = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', key); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [onClose]);

  const submit = form.handleSubmit(() => {
    if (!user) { toast('Sign in to complete your booking.', 'err'); onClose(); return nav('/auth', { state: { from: loc.pathname } }); }
    const id = 'BG' + Math.floor(100000 + Math.random() * 900000);
    addBooking({ id, bikeId: bike.id, bikeName: bike.name, ...values, days: price.days, total: price.total });
    toast(`Booking ${id} confirmed!`); onClose(); nav('/bookings');
  });

  return createPortal(
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" role="dialog" aria-modal="true" aria-label={`Book ${bike.name}`} onSubmit={submit} noValidate>
        <button type="button" className="icon-btn x" aria-label="Close" onClick={onClose}>✕</button>
        <h2>Book {bike.name}</h2>
        <Field as="select" inputRef={first} label="Pick-up city" name="city" value={values.city} onChange={form.onChange}>{bike.cities.map((c) => <option key={c}>{c}</option>)}</Field>
        <div className="row2">
          <Field label="Pick-up date" type="date" name="start" min={todayISO()} value={values.start} onChange={form.onChange} onBlur={form.onBlur} error={form.showError('start')} />
          <Field label="Return date" type="date" name="end" min={values.start} value={values.end} onChange={form.onChange} onBlur={form.onBlur} error={form.showError('end')} />
        </div>
        <ul className="bill">
          <li><span>{inr(bike.price)} × {price.days} day{price.days > 1 ? 's' : ''}</span><span>{inr(price.sub)}</span></li>
          <li><span>Insurance (5%)</span><span>{inr(price.insurance)}</span></li>
          <li><span>Refundable deposit</span><span>{inr(DEPOSIT)}</span></li>
          <li className="total"><span>Total</span><span>{inr(price.total)}</span></li>
        </ul>
        <button className="btn btn-primary block">Confirm booking</button>
      </form>
    </div>, document.body);
}
