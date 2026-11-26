import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isBlockyToy = location.pathname === '/blocky-toy';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-dashed"
      style={{ borderColor: 'hsl(var(--border-dashed))' }}
    >
      <div className="container max-w-3xl py-4">
        <nav aria-label="Main Navigation" className="flex items-center justify-between gap-4">
          {/* Logo */}
          {isHome ? (
            <a
              href="#"
              aria-label="Gusti Rafi Portfolio Home"
              className="text-foreground font-semibold hover-opacity flex items-center gap-1.5 shrink-0"
            >
              <span className="text-dim text-xs">~</span>
              gusti.rafi
            </a>
          ) : (
            <Link
              to="/"
              aria-label="Gusti Rafi Portfolio Home"
              className="text-foreground font-semibold hover-opacity flex items-center gap-1.5 shrink-0"
            >
              <span className="text-dim text-xs">~</span>
              gusti.rafi
            </Link>
          )}

          {/* Navigation */}
          <div className="flex items-center gap-4 sm:gap-6 text-sm text-muted-foreground">
            <a
              href={isHome ? '#projects' : '/#projects'}
              className="link-hover hover:text-foreground"
            >
              projects
            </a>
            <a
              href={isHome ? '#about' : '/#about'}
              className="link-hover hover:text-foreground"
            >
              about
            </a>
            <a
              href={isHome ? '#contact' : '/#contact'}
              className="link-hover hover:text-foreground"
            >
              contact
            </a>
            <Link
              to="/blocky-toy"
              className={`link-hover hover:text-foreground ${
                isBlockyToy ? 'text-foreground underline decoration-foreground' : ''
              }`}
            >
              blocky-toy
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
