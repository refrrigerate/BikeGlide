import { Link, useLocation } from 'react-router-dom';
import { CITIES } from '../data';
import { Logo } from './Navbar';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { user, toast } = useApp();
  const { pathname } = useLocation();
  return (
    <>
      {!user && pathname === '/' && <section className="cta"><h2>Ready to ride?</h2><p>Create a free account and book your first bike in under a minute.</p>
        <Link to="/auth?mode=signup" className="btn btn-light">Create free account</Link></section>}
      <footer className="footer">
        <div className="container fgrid">
          <div><Logo /><p>India's trusted two-wheeler rental platform. Ride clean, ride safe.</p>
            <form className="subscribe" onSubmit={(e) => { e.preventDefault(); toast('Thanks! Ride tips are on the way.'); e.target.reset(); }}>
              <input type="email" required placeholder="Get ride tips by email" aria-label="Email for ride tips" /><button className="btn btn-primary sm">Join</button></form></div>
          <div><h4>Quick links</h4>{[['/', 'Home'], ['/bikes', 'Browse Bikes'], ['/list-your-bike', 'List Your Bike'], ['/about', 'About'], ['/contact', 'Contact']].map(([t, l]) => <Link key={t} to={t}>{l}</Link>)}</div>
          <div><h4>Account</h4><Link to="/auth">Sign in</Link><Link to="/auth?mode=signup">Sign up</Link><Link to="/bookings">My bookings</Link></div>
          <div><h4>Cities</h4>{CITIES.map((c) => <Link key={c.name} to={`/bikes?city=${c.name}`}>{c.name}</Link>)}</div>
        </div>
        <p className="copy">© 2026 BikeGlide Technologies Pvt. Ltd. — Academic project, Team 21, Chitkara University.</p>
      </footer>
    </>
  );
}
