import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
];

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // "Writing" is a section of the home page. A plain #writing anchor would be
  // read as a route by HashRouter, so pass the target through router state.
  const goToWriting = () => {
    setMenuOpen(false);
    navigate('/', { state: { scrollTo: 'writing' }, replace: location.pathname === '/' });
  };

  const linkClass = (active: boolean) =>
    `relative py-1 text-sm transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-aqua after:transition-opacity ${
      active ? 'text-ink after:opacity-100' : 'text-graphite after:opacity-0 hover:text-ink'
    }`;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled || menuOpen ? 'border-line' : 'border-transparent'
      } ${menuOpen ? 'bg-white' : 'bg-white/70'}`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link to="/" className="text-[17px] font-semibold tracking-tight text-ink">
          Conner DeFeo
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} aria-current={active ? 'page' : undefined} className={linkClass(active)}>
                {label}
              </Link>
            );
          })}
          <button type="button" onClick={goToWriting} className={linkClass(false)}>
            Writing
          </button>
        </div>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="-mr-2 p-2 text-ink md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col border-t border-line px-6 py-2 md:hidden">
          {LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-line py-4 text-lg ${
                location.pathname === to ? 'text-aqua-deep' : 'text-ink'
              }`}
            >
              {label}
            </Link>
          ))}
          <button type="button" onClick={goToWriting} className="py-4 text-left text-lg text-ink">
            Writing
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
