import { useApp } from '../context/AppContext';
import useForm from '../hooks/useForm';
import Field from '../components/Field';
import { CITIES, CATEGORIES } from '../data';

export default function ListBike() {
  const { toast } = useApp();
  const form = useForm({ name: '', category: 'Scooter', city: 'Chandigarh', price: '' }, (v) => {
    const e = {}; if (v.name.trim().length < 3) e.name = 'Enter the bike name and model.';
    if (!(+v.price >= 500)) e.price = 'Daily price must be at least ₹500.'; return e;
  });
  const submit = form.handleSubmit(() => toast('Thanks! Our team will verify your bike within 48 hours.'));
  const c = (n) => ({ name: n, value: form.values[n], onChange: form.onChange, onBlur: form.onBlur, error: form.showError(n) });
  return (
    <section className="auth"><div className="auth-card"><h1>List your bike</h1><p className="muted">Earn when your bike is parked. We handle bookings and insurance.</p>
      <form onSubmit={submit} noValidate>
        <Field label="Bike name and model" placeholder="e.g. Honda Activa 6G" {...c('name')} />
        <div className="row2"><Field as="select" label="Category" {...c('category')}>{CATEGORIES.map((x) => <option key={x}>{x}</option>)}</Field>
          <Field as="select" label="City" {...c('city')}>{CITIES.map((x) => <option key={x.name}>{x.name}</option>)}</Field></div>
        <Field label="Price per day (₹)" type="number" min="500" placeholder="1500" {...c('price')} />
        <button className="btn btn-primary block">Submit for review</button></form></div></section>
  );
}
