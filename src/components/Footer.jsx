import { Link } from 'react-router-dom';

const footerLinks = [
  { name: 'Privacy', path: '/privacy' },
  { name: 'Terms', path: '/terms' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-mint/30 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Left: Copyright */}
          <p className="font-heading text-sm text-gray-600">
            © {new Date().getFullYear()} ALPIX. All rights reserved.
          </p>

          {/* Center: Built by */}
          <p className="font-heading text-sm text-gray-600">
            Crafted by {' '}
            <a
              href="https://www.linkedin.com/in/grish-narayanan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage hover:underline font-medium"
            >
              Grish Narayanan
            </a>
          </p>

          {/* Right: Links */}
          <ul className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="font-heading text-sm text-gray-600 hover:text-sage transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </footer>
  );
}
