import React, { useState, useEffect } from 'react';
import {
  HashRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Home from './pages/Home';
import Rentals from './pages/Rentals';
import Products from './pages/Products';
import Contact from './pages/Contact';

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'RENTALS', path: '/rentals' },
  { name: 'THE LAB', path: '/products' },
  { name: 'CONTACT', path: '/contact' },
];

/**
 * Spinning logo component — reused in navbar and footer.
 * The image itself is static; only the wrapper rotates.
 */
const SpinningLogo: React.FC<{
  className?: string;
  speed?: 'fast' | 'slow';
}> = ({ className = '', speed = 'fast' }) => {
  const spinClass =
    speed === 'fast' ? 'tranced-logo-spin' : 'tranced-logo-spin-slow';
  return (
    <div className={`${spinClass} ${className}`}>
      <img
        src="/logo.png"
        alt="TRANCED."
        className="h-full w-full object-contain"
      />
    </div>
  );
};

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when the route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        isScrolled || mobileOpen
          ? 'bg-black/95 backdrop-blur-xl border-b border-white/5 py-4'
          : 'bg-transparent py-8 md:py-12'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-4 md:space-x-6 group">
          {/* === SPINNING LOGO === */}
          <SpinningLogo className="h-10 w-10 md:h-12 md:w-12 opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="text-lg font-black tracking-[-0.05em] uppercase">
            TRANCED.
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[10px] font-black tracking-[0.35em] transition-all uppercase ${
                location.pathname === link.path
                  ? 'text-white'
                  : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden text-white p-2 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="w-6 h-6" strokeWidth={1.5} />
          ) : (
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile menu drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? 'max-h-screen mt-4' : 'max-h-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-12 flex flex-col space-y-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-2xl font-black tracking-[0.15em] uppercase transition-colors ${
                location.pathname === link.path
                  ? 'text-white'
                  : 'text-zinc-600 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black border-t border-white/5 py-32">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start gap-24">
        <div className="max-w-md space-y-10">
          <div className="flex items-center space-x-5">
            <SpinningLogo
              className="h-8 w-8 opacity-40"
              speed="slow"
            />
            <span className="text-xl font-black tracking-tighter uppercase">
              TRANCED.
            </span>
          </div>
          <p className="text-zinc-600 text-sm leading-relaxed font-light tracking-wide">
            Leading-edge technical infrastructure for the world's most
            immersive live experiences. Engineering atmosphere through hardware
            and intelligence.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-16 md:gap-32">
          <div>
            <h4 className="text-[10px] font-black text-zinc-500 mb-10 tracking-[0.5em] uppercase">
              Navigation
            </h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-widest">
              <li>
                <Link
                  to="/"
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/rentals"
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  Rentals
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  The Lab
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black text-zinc-500 mb-10 tracking-[0.5em] uppercase">
              Connect
            </h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-widest">
              <li>
                <Link
                  to="/contact"
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="mailto:trancedproductions@gmail.com"
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  Email HQ
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[9px] font-black tracking-[0.6em] text-zinc-800 uppercase text-center md:text-left">
          &copy; {new Date().getFullYear()} TRANCED. PRODUCTIONS &
          ENTERTAINMENT // ALL RIGHTS RESERVED
        </div>
        <div className="flex space-x-8 text-[9px] font-black tracking-[0.4em] text-zinc-900 uppercase">
          <span>STABLE_BUILD_2.5</span>
          <span>LATENCY: 12MS</span>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
