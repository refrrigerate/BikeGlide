import { useState } from 'react';
import { useApp } from '../context/AppContext';
import useForm from '../hooks/useForm';
import Field from '../components/Field';
import { FAQ } from '../data';

const REASONS = ['Booking Enquiry', 'Bike Availability', 'Pricing & Plans', 'Technical Support', 'Feedback', 'Other'];
const Ico = ({ d }) => (<span className="info-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}</svg></span>);
const MAIL = <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>;
const PHONE = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />;
const PIN = <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>;

export default function Contact() {
  const { user, toast, saveMessage } = useApp();
  const [sent, setSent] = useState('');
  const blank = { name: user?.name || '', email: user?.email || '', phone: user?.phone || '', reason: '', subject: '', message: '' };
  const f = useForm(blank, (v) => {
    const e = {};
    if (v.name.trim().length < 3) e.name = 'Please enter your full name (at least 3 characters).';
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email address.';
    if (v.phone && !/^(\+91)?[\s-]?[6-9]\d{4}[\s-]?\d{5}$/.test(v.phone.trim())) e.phone = 'Enter a valid 10-digit phone number, or leave it empty.';
    if (!v.reason) e.reason = 'Please select a contact reason.';
    if (!v.subject.trim()) e.subject = 'Please enter a subject.';
    if (v.message.trim().length < 20) e.message = 'Your message should be at least 20 characters.';
    return e;
  });
  const { values: v } = f;
  const c = (n) => ({ name: n, value: v[n], onChange: (e) => { setSent(''); f.onChange(e); }, onBlur: f.onBlur, error: f.showError(n) });
  const submit = f.handleSubmit(() => {
    saveMessage({ ...v });
    const first = v.name.trim().split(' ')[0];
    f.reset({ ...blank });
    setSent(`Thanks ${first}! Your message has been sent. We'll reply within 24 hours.`);
    toast('Message sent to BikeGlide support!');
  });

  return (
    <>
      <section className="page-hero"><h1>Contact Us</h1><p>Have a question about rentals, availability, or your next ride? We're here to help.</p></section>
      <section className="section"><div className="container contact-grid">
        <div className="panel">
          <h2>Send us a message</h2>
          <p className="muted">Fill out the form below and our team will get back to you within 24 hours.</p>
          {sent && <p className="ok banner" role="status">{sent}</p>}
          <form onSubmit={submit} noValidate>
            <fieldset><legend>Your details</legend>
              <div className="row2"><Field label="Full Name" placeholder="Your full name" autoComplete="name" {...c('name')} /><Field label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" {...c('email')} /></div>
              <div className="row2"><Field label="Phone Number (optional)" type="tel" placeholder="+91 98765 43210" autoComplete="tel" {...c('phone')} />
                <Field as="select" label="Contact Reason" {...c('reason')}><option value="">Select a reason</option>{REASONS.map((r) => <option key={r}>{r}</option>)}</Field></div>
            </fieldset>
            <fieldset><legend>Your message</legend>
              <Field label="Subject" placeholder="Brief subject of your message" maxLength={100} {...c('subject')} />
              <Field as="textarea" rows="5" label="Message" placeholder="Describe your query in detail..." maxLength={1000} hint={`${v.message.length} / 1000`} {...c('message')} />
            </fieldset>
            <button className="btn btn-primary block">Send Message</button>
          </form>
        </div>

        <aside className="info-col">
          <div className="info-card"><Ico d={MAIL} /><div><small>Email</small><a href="mailto:support@bikeglide.example">support@bikeglide.example</a></div></div>
          <div className="info-card"><Ico d={PHONE} /><div><small>Phone</small><a href="tel:+919876543210">+91 98765 43210</a></div></div>
          <div className="info-card"><Ico d={PIN} /><div><small>Location</small><span>Chandigarh, India</span></div></div>
          <p className="hours"><strong>Support hours:</strong> Monday to Saturday, 9 AM to 6 PM IST. For urgent roadside assistance, call our 24/7 helpline.</p>
          <h3 className="faq-title">Quick Answers</h3>
          {FAQ.map(([q, a]) => (<details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>))}
        </aside>
      </div></section>
    </>
  );
}
