import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const Logo = () => (<Link to="/" className="logo" aria-label="BikeGlide home"><span className="logo-mark" aria-hidden="true">B</span>Bike<b>Glide</b></Link>);

export default function Navbar() {
  const { user, logout, theme, setTheme } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  const links = [['/', 'Home'], ['/bikes', 'Browse Bikes'], ['/list-your-bike', 'List Your Bike'], ['/about', 'About'], ['/contact', 'Contact']];
  return (
    <header className="nav-wrap">
      <a href="#main" className="skip">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <Logo />
        <button className="icon-btn burger" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        <ul className={'nav-links' + (open ? ' open' : '')}>
          {links.map(([to, label]) => (<li key={to}><NavLink to={to} end={to === '/'}>{label}</NavLink></li>))}
          {user && <li><NavLink to="/bookings">My Bookings</NavLink></li>}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Toggle dark mode" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀' : '☾'}</button>
          {user ? (<><span className="hi"><i>{user.name[0]}</i>{user.name.split(' ')[0]}</span><button className="btn btn-primary sm" onClick={logout}>Logout</button></>)
            : (<><Link to="/auth" className="link-btn">Sign in</Link><Link to="/auth?mode=signup" className="btn btn-primary sm">Get started</Link></>)}
        </div>
      </nav>
    </header>
  );
}
