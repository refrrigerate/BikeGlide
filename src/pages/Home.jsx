import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BikeCard from '../components/BikeCard';
import { BIKES, CITIES, REVIEWS, bikesIn } from '../data';

const STEPS = [['🔍', 'Find your ride', 'Pick your city and dates to see bikes available near you.'], ['⚡', 'Book in seconds', 'See the full price upfront and confirm your booking instantly.'], ['🏍', 'Pick up and ride', 'Collect your bike at the hub with your licence and hit the road.']];
const WHY = [['🔧', 'Certified maintenance', 'Every bike passes a 20-point safety check before each rental.'], ['🛡', 'Comprehensive insurance', 'Ride knowing you are covered on the road.'], ['🎧', '24/7 roadside assistance', 'Our support team is a call away, day or night.']];

export default function Home() {
  const nav = useNavigate();
  const [city, setCity] = useState('Chandigarh');
  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <h1>Rent the bike.<br />Skip the paperwork.</h1>
          <p>Scooters, cruisers and adventure bikes in five cities. Pick one, see the full price, ride today.</p>
          <form className="search" onSubmit={(e) => { e.preventDefault(); nav(`/bikes?city=${city}`); }}>
            <label>City<select value={city} onChange={(e) => setCity(e.target.value)}>{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>
            <button className="btn btn-primary">Find bikes</button>
          </form>
          <ul className="stats"><li><b>{BIKES.length}</b> bikes</li><li><b>{CITIES.length}</b> cities</li><li><b>4.8</b> average rating</li></ul>
        </div>
        <div className="hero-road" aria-hidden="true"><span>🏍</span></div>
      </section>

      <section className="section"><div className="container">
        <header className="sec-head"><h2>Featured bikes</h2><p>Our most popular rides, serviced before every trip.</p></header>
        <div className="grid">{BIKES.slice(0, 4).map((b) => <BikeCard key={b.id} bike={b} />)}</div>
        <p className="center"><Link to="/bikes" className="btn btn-ghost">View all bikes</Link></p>
      </div></section>

      <section className="section alt"><div className="container two">
        <div><h2>How it works</h2>
          <ol className="steps">{STEPS.map(([i, t, d], n) => (<li key={t}><span className="step-ico">{i}<em>{n + 1}</em></span><div><h3>{t}</h3><p>{d}</p></div></li>))}</ol></div>
        <aside className="why"><h2>Why BikeGlide?</h2>
          {WHY.map(([i, t, d]) => (<div className="why-item" key={t}><span>{i}</span><div><h3>{t}</h3><p>{d}</p></div></div>))}
          <div className="why-foot"><div><b>20</b><small>point safety check</small></div>
            <svg viewBox="0 0 44 44" width="64" height="64" role="img" aria-label="4.8 out of 5 rating"><circle cx="22" cy="22" r="18" className="ring-bg" /><circle cx="22" cy="22" r="18" className="ring" pathLength="100" strokeDasharray="96 100" /><text x="22" y="26" textAnchor="middle">4.8</text></svg></div></aside>
      </div></section>

      <section className="section"><div className="container">
        <header className="sec-head"><h2>Popular cities</h2><p>Pick a city to see the bikes available there.</p></header>
        <div className="cities">{CITIES.map((c) => (
          <Link key={c.name} to={`/bikes?city=${c.name}`} className="city" style={{ '--tone': c.tone, '--img': `url(${c.img})` }}>
            <strong>{c.name}</strong><span>{bikesIn(c.name)} bikes available</span><em>Explore</em></Link>))}</div>
      </div></section>

      <section className="section alt"><div className="container">
        <header className="sec-head"><h2>What riders say</h2></header>
        <div className="grid three">{REVIEWS.map((r) => (
          <figure className="review" key={r.name}><blockquote>“{r.text}”</blockquote>
            <figcaption><i>{r.name[0]}</i><div><b>{r.name}</b><small>{r.city} · rode the {r.bike}</small></div></figcaption></figure>))}</div>
      </div></section>
    </>
  );
}
