import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const STATS = [{ target: 500, suffix: '+', label: 'Bikes available' }, { target: 10, suffix: '+', label: 'Cities covered' }, { target: 10, suffix: 'K+', label: 'Happy riders' }, { text: '24/7', label: 'Roadside support' }];
const VALUES = [['Safety First', 'Every bike passes a 20-point safety inspection before each rental. No exceptions.'], ['Transparent Pricing', 'What you see is what you pay. No hidden fees, no surprise charges at pickup.'], ['Rider First', 'Every decision we make, from bike selection to insurance, is made with the rider in mind.']];

// Counts up once when the page opens.
function Stat({ target, suffix = '', text, label }) {
  const [n, setN] = useState(text ? 0 : 0);
  useEffect(() => {
    if (text) return undefined;
    let step = 0;
    const t = setInterval(() => { step += 1; setN(Math.round((target * step) / 40)); if (step >= 40) clearInterval(t); }, 28);
    return () => clearInterval(t);
  }, [target, text]);
  return <div className="stat-card"><b>{text || n + suffix}</b><span>{label}</span></div>;
}

export default function About() {
  return (
    <>
      <section className="page-hero stats-hero"><h1>About BikeGlide</h1><p>We're on a mission to make two-wheel travel simple, safe, and accessible across India.</p></section>
      <div className="container stats-row">{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>

      <section className="section"><div className="container narrow"><p className="lead"><strong>BikeGlide</strong> was built with one simple idea: getting around Indian cities should be easy, affordable, and enjoyable. Whether you're exploring Goa's coastline on a weekend, commuting through Chandigarh, or embarking on a Himalayan road trip, we want the right bike to always be within reach.</p></div></section>

      <section className="section-tight"><div className="container">
        <div className="two top about-row">
          <div><h2>Our Mission</h2>
            <p>To democratise two-wheel mobility across India by providing a reliable, transparent, and rider-first bike rental experience, from nimble Italian scooters to superbikes, cruisers and adventure tourers.</p>
            <p>We believe every journey deserves a well-maintained bike, fair pricing, and the peace of mind that comes from knowing help is always nearby.</p>
            <ul className="values">{VALUES.map(([t, d]) => (<li key={t}><span className="dot" aria-hidden="true" /><div><h3>{t}</h3><p>{d}</p></div></li>))}</ul>
          </div>
          <aside className="dark-card"><h3>Our Commitment</h3>
            <p>BikeGlide partners only with trusted bike owners and authorised dealers. Every vehicle on our platform is verified, insured, and serviced regularly.</p>
            <p>We provide comprehensive rental insurance on every booking so that riders can focus on the road, not the what-ifs.</p>
            <p>Our 24/7 roadside assistance team covers all major routes across our operational cities. If you run into trouble, one call is all it takes.</p></aside>
        </div>

        <div className="two top about-row">
          <div><h2>Why BikeGlide?</h2>
            <p>Unlike traditional bike rentals, BikeGlide is designed around the digital rider. Our platform makes it possible to browse, compare, and book a bike in minutes, with real-time availability, verified listings, and instant confirmation.</p>
            <p>We cover everyday commutes, city tourism, and multi-day road trips with the same level of care. A college student in Chandigarh and a tourist in Goa both deserve a clean, well-maintained ride.</p></div>
          <aside className="dark-card"><h3>Safety First</h3>
            <p>All riders are encouraged to wear helmets at all times. We provide complimentary helmets with every booking.</p>
            <p>Our bikes are fitted with working headlights, indicators, and mirrors as verified during the pre-rental checklist.</p>
            <p>Riders must hold a valid driving license for the category of vehicle they rent. License verification happens at pickup.</p></aside>
        </div>
      </div></section>

      <section className="vision"><div className="container narrow"><h2>Our Vision</h2>
        <p>By 2028, we aim to be present in 50+ cities, offer electric vehicle options, and power a connected ecosystem where bike owners, riders, and service providers come together on a single trusted platform.</p>
        <Link to="/bikes" className="btn btn-primary">Start Riding Today</Link></div></section>
    </>
  );
}
