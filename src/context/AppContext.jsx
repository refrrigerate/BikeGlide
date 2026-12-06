import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const publicUser = (u) => ({ name: u.name, email: u.email, city: u.city, phone: u.phone, picture: u.picture, provider: u.provider });

// Global state: auth, favourites, bookings, theme, toasts. (Demo only: data lives in localStorage.)
export function AppProvider({ children }) {
  const [user, setUser] = useLocalStorage('bg_user', null);
  const [users, setUsers] = useLocalStorage('bg_users', []);
  const [favs, setFavs] = useLocalStorage('bg_favs', []);
  const [bookings, setBookings] = useLocalStorage('bg_bookings', []);
  const [, setMessages] = useLocalStorage('bg_messages', []);
  const [remember, setRemember] = useLocalStorage('bg_remember', true);
  const [theme, setTheme] = useLocalStorage('bg_theme', 'light');
  const [toasts, setToasts] = useState([]);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  // "Remember me" off: sign the person out when they come back in a new browser session.
  useEffect(() => {
    if (user && !remember && !sessionStorage.getItem('bg_session')) setUser(null);
    sessionStorage.setItem('bg_session', '1');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((msg, type = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => dismiss(id), 3500);
  }, [dismiss]);

  const toggleFav = useCallback((id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])), [setFavs]);

  const signUp = (u) => {
    const email = u.email.trim().toLowerCase();
    if (users.some((x) => x.email === email)) return 'An account with this email already exists.';
    const rec = { ...u, email, provider: 'email' };
    setUsers([...users, rec]); setUser(publicUser(rec)); setRemember(true); return null;
  };
  const signIn = (emailRaw, password, rem = true) => {
    const email = emailRaw.trim().toLowerCase();
    const u = users.find((x) => x.email === email);
    if (u && !u.password) return 'This account uses Google. Use "Continue with Google".';
    if (!u || u.password !== password) return 'Email or password is incorrect.';
    setUser(publicUser(u)); setRemember(rem); return null;
  };
  // Google: sign in if the email is known, otherwise create the account on the fly.
  const googleLogin = (p) => {
    const email = p.email.trim().toLowerCase();
    const found = users.find((x) => x.email === email);
    const rec = found ? { ...found, picture: p.picture || found.picture } : { name: p.name, email, picture: p.picture, provider: 'google', city: '' };
    setUsers(found ? users.map((x) => (x.email === email ? rec : x)) : [...users, rec]);
    setUser(publicUser(rec)); setRemember(true);
    return { isNew: !found, name: rec.name };
  };
  const resetPassword = (emailRaw, password) => {
    const email = emailRaw.trim().toLowerCase();
    if (!users.some((x) => x.email === email)) return 'No account found with this email.';
    setUsers(users.map((x) => (x.email === email ? { ...x, password } : x)));
    return null;
  };
  const logout = () => { setUser(null); toast('You have been signed out.'); };
  const saveMessage = (m) => setMessages((x) => [{ ...m, at: new Date().toISOString() }, ...x]);

  const myBookings = useMemo(() => bookings.filter((b) => b.email === user?.email), [bookings, user]);
  const addBooking = (b) => setBookings((x) => [{ ...b, email: user.email }, ...x]);
  const cancelBooking = (id) => { setBookings((x) => x.filter((b) => b.id !== id)); toast('Booking cancelled.'); };

  const value = { user, signUp, signIn, googleLogin, resetPassword, logout, saveMessage, favs, toggleFav, myBookings, addBooking, cancelBooking, theme, setTheme, toast, toasts, dismiss };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
