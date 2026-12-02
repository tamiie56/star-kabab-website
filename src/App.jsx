import { Suspense, lazy, useEffect } from 'react';
import { prewarm } from './lib/videos.js';
import { usePath, Link } from './lib/router.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PageTitle from './components/PageTitle.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Cart from './pages/Cart.jsx';
import Track from './pages/Track.jsx';
import Reserve from './pages/Reserve.jsx';
import Branches from './pages/Branches.jsx';
import About from './pages/About.jsx';
import Credits from './pages/Credits.jsx';
import { Privacy, Terms } from './pages/Legal.jsx';

// Admin panel er code shudhu /admin e gele load hoy.
const Admin = lazy(() => import('./pages/admin/Admin.jsx'));

const pages = {
  '/': [Home, 'Dhaka'],
  '/menu': [Menu, 'Menu'],
  '/cart': [Cart, 'Cart'],
  '/track': [Track, 'Track order'],
  '/reserve': [Reserve, 'Reserve a table'],
  '/branches': [Branches, 'Branches'],
  '/about': [About, 'About us'],
  '/privacy': [Privacy, 'Privacy policy'],
  '/terms': [Terms, 'Terms & conditions'],
  '/photo-credits': [Credits, 'Photo credits'],
};

function NotFound() {
  return (
    <>
      <PageTitle title="Page not found" />
      <div className="wrap section"><Link to="/">Go to the home page</Link></div>
    </>
  );
}

export default function App() {
  const path = usePath();
  const [Page, title] = pages[path] ?? [NotFound, 'Page not found'];

  const isAdmin = path === '/admin' || path.startsWith('/admin/');

  // Website khola hole baki header video gulo piche load kore rakhe.
  useEffect(() => {
    if (isAdmin) return undefined;
    const timer = setTimeout(prewarm, 2500);
    return () => clearTimeout(timer);
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) document.title = `${title} | Star Kabab & Restaurant`;
  }, [title, isAdmin]);

  if (isAdmin) {
    return (
      <Suspense fallback={<p className="boot" role="status">Loading admin panel…</p>}>
        <Admin />
      </Suspense>
    );
  }

  return (
    <>
      <Header />
      <main key={path} className="page"><Page /></main>
      <Footer />
    </>
  );
}
