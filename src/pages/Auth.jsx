import { useState, useCallback } from 'react';
import { useSearchParams, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import useForm from '../hooks/useForm';
import Field from '../components/Field';
import Modal from '../components/Modal';
import GoogleButton from '../components/GoogleButton';
import { CITIES } from '../data';

const strength = (p) => [/.{8,}/, /[A-Za-z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(p)).length;
const STRENGTH_LABEL = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const newCaptcha = () => Array.from({ length: 5 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');
const EMAIL = /^\S+@\S+\.\S+$/;

function PasswordField({ show, onToggle, ...props }) {
  return (<div className="pw"><Field type={show ? 'text' : 'password'} {...props} /><button type="button" className="link-btn show" onClick={onToggle}>{show ? 'Hide' : 'Show'}</button></div>);
}

function SignIn({ onDone, onSwitch, notice }) {
  const { signIn, googleLogin, toast } = useApp();
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [captcha, setCaptcha] = useState(newCaptcha);
  const [msg, setMsg] = useState('');
  const [reset, setReset] = useState(false);
  const form = useForm({ email: '', password: '', code: '' }, (v) => {
    const e = {};
    if (!EMAIL.test(v.email)) e.email = 'Please enter a valid email address.';
    if (v.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (v.code.trim().toUpperCase() !== captcha) e.code = 'Security code does not match.';
    return e;
  });
  const { values: v } = form;
  const c = (n) => ({ name: n, value: v[n], onChange: form.onChange, onBlur: form.onBlur, error: form.showError(n) });
  // A new code always clears the old answer, so a stale entry never fails the check.
  const refresh = () => { setCaptcha(newCaptcha()); form.onChange({ target: { name: 'code', value: '' } }); };

  const submit = form.handleSubmit(() => {
    const err = signIn(v.email, v.password, remember);
    if (err) { setMsg(err); refresh(); return; }
    toast('Welcome back!'); onDone();
  });
  const onGoogle = (p) => { const r = googleLogin(p); toast(r.isNew ? `Welcome to BikeGlide, ${r.name}!` : `Welcome back, ${r.name}!`); onDone(); };

  return (
    <>
      <h1>Welcome back</h1>
      <p className="muted">Sign in to book bikes and manage your rides.</p>
      {(notice || msg) && <p className="err banner" role="alert">{msg || notice}</p>}
      <form onSubmit={submit} noValidate>
        <Field label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" {...c('email')} />
        <PasswordField show={show} onToggle={() => setShow(!show)} label="Password" placeholder="Enter your password" autoComplete="current-password" {...c('password')} />
        <div className="field">
          <label htmlFor="captcha-in">Security Check</label>
          <div className="captcha-row">
            <div className="captcha-box"><span className="captcha-code" aria-live="polite">{captcha}</span><button type="button" className="captcha-refresh" onClick={refresh} aria-label="Get a new code">↻</button></div>
            <input id="captcha-in" name="code" placeholder="Enter code" maxLength={5} autoComplete="off" value={v.code} onChange={form.onChange} onBlur={form.onBlur} aria-invalid={!!form.showError('code')} className={form.showError('code') ? 'bad-input' : ''} />
          </div>
          {form.showError('code') && <small className="err">{form.showError('code')}</small>}
        </div>
        <div className="form-links">
          <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
          <button type="button" className="link-btn" onClick={() => setReset(true)}>Forgot password?</button>
        </div>
        <button className="btn btn-primary block">Sign In</button>
      </form>
      <div className="divider"><span>OR</span></div>
      <GoogleButton label="Continue with Google" onProfile={onGoogle} onError={setMsg} />
      <p className="switch">New to BikeGlide? <button type="button" className="link-btn" onClick={onSwitch}>Create an account</button></p>
      {reset && <ResetModal initialEmail={v.email} onClose={() => setReset(false)} />}
    </>
  );
}

function ResetModal({ initialEmail, onClose }) {
  const { resetPassword, toast } = useApp();
  const [msg, setMsg] = useState('');
  const form = useForm({ email: initialEmail, password: '', confirm: '' }, (v) => {
    const e = {};
    if (!EMAIL.test(v.email)) e.email = 'Enter a valid account email.';
    if (v.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (v.confirm !== v.password) e.confirm = 'Passwords do not match.';
    return e;
  });
  const { values: v } = form;
  const c = (n) => ({ name: n, value: v[n], onChange: form.onChange, onBlur: form.onBlur, error: form.showError(n) });
  const submit = form.handleSubmit(() => {
    const err = resetPassword(v.email, v.password);
    if (err) return setMsg(err);
    toast('Password updated. You can sign in now.'); onClose();
  });
  return (
    <Modal title="Reset password" subtitle="Enter your account email and choose a new password." onClose={onClose}>
      {msg && <p className="err banner" role="alert">{msg}</p>}
      <form onSubmit={submit} noValidate>
        <Field label="Email Address" type="email" placeholder="you@example.com" {...c('email')} />
        <Field label="New Password" type="password" placeholder="Min. 8 characters" {...c('password')} />
        <Field label="Confirm New Password" type="password" placeholder="Repeat password" {...c('confirm')} />
        <button className="btn btn-primary block">Update Password</button>
      </form>
    </Modal>
  );
}

function SignUp({ onDone, onSwitch }) {
  const { signUp, googleLogin, toast } = useApp();
  const [show, setShow] = useState(false);
  const [terms, setTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [tried, setTried] = useState(false);
  const [msg, setMsg] = useState('');
  const form = useForm({ name: '', email: '', phone: '', password: '', confirm: '', city: '' }, (v) => {
    const e = {};
    if (v.name.trim().length < 3) e.name = 'Name must be at least 3 characters.';
    if (!EMAIL.test(v.email)) e.email = 'Please enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (v.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (v.confirm !== v.password) e.confirm = 'Passwords do not match.';
    if (!v.city) e.city = 'Please select your city.';
    return e;
  });
  const { values: v } = form;
  const c = (n) => ({ name: n, value: v[n], onChange: form.onChange, onBlur: form.onBlur, error: form.showError(n) });
  const s = strength(v.password);
  const closeTerms = useCallback(() => setShowTerms(false), []);

  const submit = (e) => {
    setTried(true); setMsg('');
    if (!terms) { e.preventDefault(); form.handleSubmit(() => {})(e); return; }
    form.handleSubmit(() => {
      const err = signUp({ name: v.name.trim(), email: v.email, phone: v.phone, password: v.password, city: v.city });
      if (err) return setMsg(err);
      toast('Account created. Welcome to BikeGlide!'); onDone();
    })(e);
  };
  const onGoogle = (p) => { const r = googleLogin(p); toast(r.isNew ? `Welcome to BikeGlide, ${r.name}!` : `Welcome back, ${r.name}!`); onDone(); };

  return (
    <>
      <h1>Create your account</h1>
      <p className="muted">It's free and takes less than a minute.</p>
      {msg && <p className="err banner" role="alert">{msg}</p>}
      <form onSubmit={submit} noValidate>
        <Field label="Full Name" placeholder="Your full name" autoComplete="name" {...c('name')} />
        <div className="row2">
          <Field label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" {...c('email')} />
          <Field label="Phone Number" type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit mobile" autoComplete="tel" {...c('phone')} />
        </div>
        <PasswordField show={show} onToggle={() => setShow(!show)} label="Password" placeholder="Min. 8 characters" autoComplete="new-password" {...c('password')} />
        <div className={'meter s' + s} aria-hidden="true"><i /><i /><i /><i /></div>
        <p className="tiny muted meter-text">{s ? `Strength: ${STRENGTH_LABEL[s]}` : 'Use 8+ characters with letters, numbers and symbols.'}</p>
        <Field label="Confirm Password" type="password" placeholder="Repeat password" autoComplete="new-password" {...c('confirm')} />
        <Field as="select" label="City" {...c('city')}><option value="">Select your city</option>{CITIES.map((x) => <option key={x.name}>{x.name}</option>)}<option>Other</option></Field>
        <div className="field">
          <label className="check"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> <span>I agree to the <button type="button" className="link-btn inline" onClick={() => setShowTerms(true)}>Terms &amp; Privacy Policy</button></span></label>
          {tried && !terms && <small className="err">Please accept the Terms &amp; Privacy Policy.</small>}
        </div>
        <button className="btn btn-primary block">Create Account</button>
      </form>
      <div className="divider"><span>OR</span></div>
      <GoogleButton label="Sign up with Google" onProfile={onGoogle} onError={setMsg} />
      <p className="switch">Already have an account? <button type="button" className="link-btn" onClick={onSwitch}>Sign in</button></p>
      {showTerms && (
        <Modal title="Terms & Privacy" subtitle="The short version of our rental rules." onClose={closeTerms}>
          <h3>Rental Terms</h3>
          <ol className="terms">
            <li>Riders must be 18+ and carry a valid driving licence at pickup.</li>
            <li>Helmets must be worn at all times. One is provided free.</li>
            <li>Fuel is not included. Return the bike with the same fuel level.</li>
            <li>A refundable ₹500 security deposit is collected per booking.</li>
            <li>Upcoming bookings can be cancelled free of charge.</li>
          </ol>
          <h3>Privacy</h3>
          <p className="muted">Your details are only used to manage your account and bookings. In this demo, all data stays in your own browser.</p>
        </Modal>
      )}
    </>
  );
}

export default function Auth() {
  const [params, setParams] = useSearchParams();
  const mode = params.get('mode') === 'signup' ? 'signup' : 'signin';
  const { user } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from || '/bookings';
  if (user) return <Navigate to={from} replace />;
  const go = (m) => setParams(m === 'signup' ? { mode: 'signup' } : {}, { state: loc.state });
  const done = () => nav(from, { replace: true });
  const isUp = mode === 'signup';

  return (
    <section className="auth">
      <div className="auth-card">
        <div className="seg" role="tablist">
          <button role="tab" aria-selected={!isUp} className={!isUp ? 'on' : ''} onClick={() => go('signin')}>Sign In</button>
          <button role="tab" aria-selected={isUp} className={isUp ? 'on' : ''} onClick={() => go('signup')}>Sign Up</button>
        </div>
        <div hidden={isUp}><SignIn onDone={done} onSwitch={() => go('signup')} notice={loc.state?.from ? 'Please sign in or create an account to continue.' : ''} /></div>
        <div hidden={!isUp}><SignUp onDone={done} onSwitch={() => go('signin')} /></div>
      </div>
    </section>
  );
}
