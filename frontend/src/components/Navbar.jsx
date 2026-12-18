import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, LogOut, Search, ShoppingCart, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = ({ onSearch, user, onLogout }) => {
  const { openAuthModal } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const panelRef = useRef(null);
  const menuToggleRef = useRef(null);
  const userDropdownRef = useRef(null);
  const userDropdownButtonRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && !userDropdownOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;

      if (userDropdownOpen) {
        setUserDropdownOpen(false);
        userDropdownButtonRef.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (
        menuOpen &&
        !panelRef.current?.contains(event.target) &&
        !menuToggleRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }

      if (
        userDropdownOpen &&
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target)
      ) {
        setUserDropdownOpen(false);
      }
    };

    const handleResize = () => {
      if (window.matchMedia('(min-width: 64rem)').matches) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen, userDropdownOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleWishlistClick = () => {
    closeMenu();
    if (!user) {
      openAuthModal();
      return;
    }
    navigate('/wishlist');
  };

  const handleCartClick = () => {
    closeMenu();
    if (!user) {
      openAuthModal();
      return;
    }
    navigate('/cart');
  };

  const handleSearch = (event) => {
    event.preventDefault();
    onSearch?.(query);
    closeMenu();
  };

  const linkClassName = ({ isActive }) =>
    `store-nav__link${isActive ? ' is-active' : ''}`;

  return (
    <header className="store-header">
      <div className="store-header__inner">
        <Link
          className="store-header__brand"
          to="/"
          aria-label="SHOPEASY home"
          onClick={closeMenu}
        >
          <span className="store-header__wordmark">SHOPEASY</span>
          <span className="store-header__tagline">
            Your one-stop shopping destination
          </span>
        </Link>

        <button
          className="store-nav__toggle"
          type="button"
          ref={menuToggleRef}
          aria-label={menuOpen ? 'Close main menu' : 'Open main menu'}
          aria-expanded={menuOpen}
          aria-controls="store-main-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span
            className={`store-nav__toggle-icon${menuOpen ? ' is-open' : ''}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </span>
        </button>

        <div
          className={`store-header__panel${menuOpen ? ' is-open' : ''}`}
          id="store-main-navigation"
          ref={panelRef}
        >
          <nav className="store-nav" aria-label="Main">
            <ul className="store-nav__list">
              <li>
                <NavLink to="/" end className={linkClassName} onClick={closeMenu}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className={linkClassName} onClick={closeMenu}>
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/categories" className={linkClassName} onClick={closeMenu}>
                  Categories
                </NavLink>
              </li>
              {user?.role === 'admin' && (
                <li>
                  <NavLink to="/admin" className={linkClassName} onClick={closeMenu}>
                    Admin
                  </NavLink>
                </li>
              )}
              <li>
                <NavLink to="/about" className={linkClassName} onClick={closeMenu}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={linkClassName} onClick={closeMenu}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          <form className="store-search" role="search" onSubmit={handleSearch}>
            <label className="store-nav__sr-only" htmlFor="store-product-search">
              Search products
            </label>
            <input
              id="store-product-search"
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="store-search__submit" type="submit" aria-label="Search">
              <Search size={19} aria-hidden="true" />
            </button>
          </form>

          <div className="store-header__actions">
            <button
              className="store-action store-action--icon"
              type="button"
              aria-label="Wishlist"
              onClick={handleWishlistClick}
            >
              <Heart size={20} aria-hidden="true" />
            </button>
            <button
              className="store-action store-action--icon"
              type="button"
              aria-label="Shopping cart"
              onClick={handleCartClick}
            >
              <ShoppingCart size={20} aria-hidden="true" />
            </button>
            <div className="store-account" ref={userDropdownRef}>
              <button
                className="store-account__toggle"
                type="button"
                ref={userDropdownButtonRef}
                aria-label={userDropdownOpen ? 'Close profile menu' : 'Open profile menu'}
                aria-expanded={userDropdownOpen}
                aria-controls="store-account-menu"
                onClick={() => setUserDropdownOpen((isOpen) => !isOpen)}
              >
                <User size={20} aria-hidden="true" />
              </button>
              {userDropdownOpen && (
                <div className="store-account__menu" id="store-account-menu">
                  <div className="store-account__details">
                    <span className="store-account__label">Profile</span>
                    {user ? (
                      <>
                        <span className="store-account__name">{user.name}</span>
                        <span className="store-account__email">{user.email}</span>
                      </>
                    ) : (
                      <span className="store-account__email">
                        Sign in to access your profile.
                      </span>
                    )}
                  </div>
                  {!user ? (
                    <button
                      className="store-account__item"
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        closeMenu();
                        openAuthModal();
                      }}
                    >
                      <User size={17} aria-hidden="true" />
                      Sign in / Register
                    </button>
                  ) : (
                    <>
                      {user.role === 'admin' && (
                        <Link
                          className="store-account__item"
                          to="/admin"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            closeMenu();
                          }}
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        className="store-account__item store-account__item--logout"
                        type="button"
                        onClick={() => {
                          onLogout?.();
                          setUserDropdownOpen(false);
                          closeMenu();
                        }}
                      >
                        <LogOut size={17} aria-hidden="true" />
                        Logout
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
