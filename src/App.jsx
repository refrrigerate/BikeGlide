import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Splash from './components/Splash';
import Toasts from './components/Toasts';
import ScrollTop from './components/ScrollTop';
import Home from './pages/Home';
import Browse from './pages/Browse';
import BikeDetail from './pages/BikeDetail';
import Auth from './pages/Auth';
import Bookings from './pages/Bookings';
import ListBike from './pages/ListBike';
import About from './pages/About';
import Contact from './pages/Contact';
import { NotFound } from './pages/Static';

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (<><Navbar /><main id="main"><Outlet /></main><Footer /><ScrollTop /><Toasts /></>);
}
// Protected route: redirects to /auth and remembers where the person wanted to go.
function Protected() {
  const { user } = useApp();
  const loc = useLocation();
  return user ? <Outlet /> : <Navigate to="/auth" state={{ from: loc.pathname }} replace />;
}
export default function App() {
  return (
    <>
      <Splash />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="bikes" element={<Browse />} />
          <Route path="bikes/:id" element={<BikeDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="auth" element={<Auth />} />
          <Route element={<Protected />}>
            <Route path="bookings" element={<Bookings />} />
            <Route path="list-your-bike" element={<ListBike />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
