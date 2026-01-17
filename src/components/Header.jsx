import { Link, useLocation } from 'react-router-dom';
import Button from './Button';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Chat', path: '/chat' },
  { name: 'Features', path: '/#features' },
  { name: 'About', path: '/#about' },
];

export default function Header() {
  const location = useLocation();

  const handleNavClick = (e, path) => {
    if (path.startsWith('/#')) {
      e.preventDefault();
      const id = path.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (location.pathname !== '/') {
        window.location.href = path;
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 font-heading text-2xl font-bold text-white hover:text-white/80 transition-colors tracking-tighter uppercase"
        >
          <img src="/alpixlogo.png" alt="Logo" className="w-8 h-8" />
          <span>ALPIX</span>
        </Link>

        {/* Navigation Links */}
        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`font-heading text-sm font-medium transition-colors hover:text-white/80 ${location.pathname === link.path
                  ? 'text-white font-bold'
                  : 'text-white'
                  }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Login Button */}
        <Button to="/login" variant="secondary" size="sm">
          Sign In
        </Button>
      </nav>
    </header>
  );
}
