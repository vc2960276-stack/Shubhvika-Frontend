import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

import {
    Search,
    UserRound,
    Heart,
    ShoppingCart,
    ChevronDown,
    Menu,
    X,
    Phone,
    Truck,
    ShieldCheck,
    Headset,
    Leaf,
    Mail,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const navigationLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About Us', path: '/about' },
    { label: 'Quality', path: '/quality' },
    { label: 'Contact Us', path: '/contact' },
];

const WISHLIST_KEY = 'samriddhi-wishlist';

export default function Header() {
    const [search, setSearch] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);

    const [cartCount, setCartCount] = useState(() => {
        try {
            const cart = JSON.parse(
                localStorage.getItem('se_cart') || '[]'
            );

            return Array.isArray(cart)
                ? cart.reduce(
                    (total, item) =>
                        total + (Number(item.quantity) || 0),
                    0
                )
                : 0;
        } catch {
            return 0;
        }
    });
    const [wishlistCount, setWishlistCount] = useState(() => {
        try {
            const wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
            return Array.isArray(wishlist) ? wishlist.length : 0;
        } catch (error) {
            console.error('Could not read wishlist:', error);
            return 0;
        }
    });

    const accountMenuRef = useRef(null);

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // CART COUNT SYNCHRONIZATION
    useEffect(() => {
        const updateCartCount = () => {
            try {
                const cart = JSON.parse(
                    localStorage.getItem('se_cart') || '[]'
                );

                setCartCount(
                    Array.isArray(cart)
                        ? cart.reduce(
                            (total, item) =>
                                total + (Number(item.quantity) || 0),
                            0
                        )
                        : 0
                );
            } catch (error) {
                console.error('Could not read cart:', error);
                setCartCount(0);
            }
        };

        updateCartCount();

        window.addEventListener('se-cart-updated', updateCartCount);
        window.addEventListener('storage', updateCartCount);

        return () => {
            window.removeEventListener(
                'se-cart-updated',
                updateCartCount
            );

            window.removeEventListener(
                'storage',
                updateCartCount
            );
        };
    }, []);

    useEffect(() => {
        const updateWishlistCount = () => {
            try {
                const wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
                setWishlistCount(Array.isArray(wishlist) ? wishlist.length : 0);
            } catch (error) {
                console.error('Could not read wishlist:', error);
                setWishlistCount(0);
            }
        };

        updateWishlistCount();
        window.addEventListener('samriddhi-wishlist-updated', updateWishlistCount);
        window.addEventListener('storage', updateWishlistCount);

        return () => {
            window.removeEventListener('samriddhi-wishlist-updated', updateWishlistCount);
            window.removeEventListener('storage', updateWishlistCount);
        };
    }, []);

    // CLOSE ACCOUNT MENU
    useEffect(() => {
        if (!accountMenuOpen) return undefined;

        const closeOnOutsideClick = (event) => {
            if (!accountMenuRef.current?.contains(event.target)) {
                setAccountMenuOpen(false);
            }
        };

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') {
                setAccountMenuOpen(false);
            }
        };

        document.addEventListener(
            'mousedown',
            closeOnOutsideClick
        );

        document.addEventListener(
            'keydown',
            closeOnEscape
        );

        return () => {
            document.removeEventListener(
                'mousedown',
                closeOnOutsideClick
            );

            document.removeEventListener(
                'keydown',
                closeOnEscape
            );
        };
    }, [accountMenuOpen]);

    // PRODUCT SEARCH
    const handleSearch = (e) => {
        e.preventDefault();

        const query = search.trim();

        if (!query) {
            navigate('/products');
            return;
        }
        navigate(
            `/products?search=${encodeURIComponent(query)}`
        );

        setSearch('');
        setMobileOpen(false);
    };

    // LOGOUT
    const handleLogout = () => {
        logout();

        setAccountMenuOpen(false);
        setMobileOpen(false);

        navigate('/login', { replace: true });
    };

    const closeMobile = () => {
        setMobileOpen(false);
    };

    return (
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* TOP ANNOUNCEMENT BAR */}
        <div className="hidden md:block bg-[#064D20] text-white">
          <div className="max-w-[1600px] mx-auto px-5 lg:px-10">
            <div className="min-h-9 flex items-center justify-between gap-4 text-xs font-medium">
              <div className="flex items-center gap-2">
                <Leaf size={15} className="text-lime-400" />

                <span>
                  Welcome to Shubhvika – Your Partner in Agriculture & Gardening
                  Solutions
                </span>
              </div>

              <div className="flex items-center gap-5">
                <span className="flex items-center gap-1.5">
                  <Truck size={15} />
                  Pan India Delivery
                </span>

                <span className="h-4 w-px bg-white/30" />

                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={15} />
                  Quality Assurance
                </span>

                <span className="h-4 w-px bg-white/30" />

                <span className="flex items-center gap-1.5">
                  <Headset size={15} />
                  Customer Support
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN HEADER */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-5 lg:px-10">
            <div className="min-h-[82px] flex items-center gap-5 lg:gap-8">
              {/* LOGO */}
              <Link to="/" onClick={closeMobile} className="shrink-0">
                <img
                  src="/logo.png"
                  alt="Shubhvika"
                  className="w-[190px] sm:w-[220px] lg:w-[245px] h-[65px] object-contain"
                />
              </Link>

              {/* DESKTOP SEARCH */}
              <form
                onSubmit={handleSearch}
                className="hidden md:flex flex-1 min-w-0 max-w-[650px] h-[48px] border border-gray-300 rounded-xl overflow-hidden focus-within:border-[#087C3C] focus-within:ring-2 focus-within:ring-green-100 transition"
              >
                <div className="flex-1 flex items-center px-3 min-w-0">
                  <Search size={19} className="text-gray-400 shrink-0" />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for products, categories, brands..."
                    className="w-full h-full px-3 outline-none text-sm text-gray-700"
                  />
                </div>

                <button
                  type="submit"
                  aria-label="Search products"
                  className="w-14 bg-[#087C3C] hover:bg-[#065F30] text-white flex items-center justify-center transition"
                >
                  <Search size={21} />
                </button>
              </form>

              {/* DESKTOP HEADER ACTIONS */}
              <div className="hidden lg:flex items-center gap-5 xl:gap-7 ml-auto shrink-0">
                {/* CONTACT */}
                <a
                  href="tel:+918954176451"
                  className="flex items-center gap-2.5"
                >
                  <Phone size={23} className="text-gray-900" />

                  <div>
                    <p className="text-sm font-bold text-gray-900 whitespace-nowrap">
                      +91 8954176451
                    </p>

                    <p className="text-[10px] text-gray-500">
                      Mon - Sat, 9 AM - 7 PM
                    </p>
                  </div>
                </a>

                {/* ACCOUNT */}
                <div className="relative" ref={accountMenuRef}>
                  {user ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setAccountMenuOpen((open) => !open)}
                        aria-haspopup="menu"
                        aria-expanded={accountMenuOpen}
                        className="flex items-center gap-2 text-sm font-semibold text-gray-800 hover:text-[#087C3C]"
                      >
                        <UserRound size={23} />

                        <span className="max-w-[95px] truncate">
                          {user.name}
                        </span>

                        <ChevronDown
                          size={15}
                          className={`transition-transform ${
                            accountMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {accountMenuOpen && (
                        <div
                          role="menu"
                          className="absolute right-0 top-full mt-4 w-56 bg-white rounded-xl border border-gray-100 shadow-xl p-2 z-50"
                        >
                          <Link
                            to="/account"
                            role="menuitem"
                            onClick={() => setAccountMenuOpen(false)}
                            className="block px-4 py-3 rounded-lg text-sm hover:bg-green-50"
                          >
                            My Profile
                          </Link>

                          {user.role === "admin" && (
                            <Link
                              to="/admin"
                              role="menuitem"
                              onClick={() => setAccountMenuOpen(false)}
                              className="block px-4 py-3 rounded-lg text-sm hover:bg-green-50"
                            >
                              Admin Dashboard
                            </Link>
                          )}

                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-3 rounded-lg text-sm text-red-600 hover:bg-red-50"
                          >
                            Logout
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="flex items-center gap-2 text-sm font-semibold text-gray-800 hover:text-[#087C3C]"
                    >
                      <UserRound size={23} />

                      <span className="whitespace-nowrap">
                        Login / Register
                      </span>
                    </Link>
                  )}
                </div>

                {/* WISHLIST */}
                <Link
                  to="/account?tab=wishlist"
                  aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? "item" : "items"}`}
                  className="relative text-gray-900 hover:text-[#087C3C] transition"
                >
                  <Heart size={26} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>

                {/* CART */}
                <Link
                  to="/cart"
                  aria-label={`Cart, ${cartCount} items`}
                  className="relative text-gray-900 hover:text-[#087C3C] transition"
                >
                  <ShoppingCart size={27} />

                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </Link>
              </div>

              {/* MOBILE WISHLIST AND CART */}
              <div className="ml-auto flex shrink-0 items-center gap-4 lg:hidden">
                <Link
                  to="/account?tab=wishlist"
                  aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? "item" : "items"}`}
                  className="relative text-gray-900 transition hover:text-[#087C3C]"
                >
                  <Heart size={25} />
                  {wishlistCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>

                <Link
                  to="/cart"
                  aria-label={`Cart, ${cartCount} items`}
                  className="relative text-gray-900 transition hover:text-[#087C3C]"
                >
                  <ShoppingCart size={26} />
                  {cartCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </Link>
              </div>

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                className="shrink-0 lg:hidden text-gray-800 hover:text-[#087C3C]"
                aria-label="Toggle navigation"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={27} /> : <Menu size={27} />}
              </button>
            </div>

            {/* MOBILE SEARCH */}
            <form
              onSubmit={handleSearch}
              className="md:hidden flex h-11 mb-3 border border-gray-200 rounded-lg overflow-hidden"
            >
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, brands..."
                className="flex-1 min-w-0 px-3 text-sm outline-none"
              />

              <button
                type="submit"
                aria-label="Search"
                className="w-12 bg-[#087C3C] text-white flex items-center justify-center"
              >
                <Search size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:block bg-[#07551F] text-white">
          <div className="max-w-[1600px] mx-auto px-5 lg:px-10">
            <div className="min-h-[48px] flex items-center justify-center gap-8 xl:gap-12">
              {navigationLinks.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `relative py-4 text-sm font-semibold transition whitespace-nowrap hover:text-yellow-300 ${
                      isActive ? "text-yellow-300" : "text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}

                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[3px] bg-yellow-400 rounded-t-full ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        {/* MOBILE NAVIGATION */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl max-h-[75vh] overflow-y-auto">
            <div className="p-4 space-y-1">
              {/* NAVIGATION LINKS */}
              {navigationLinks.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-sm font-semibold ${
                      isActive
                        ? "bg-green-50 text-[#087C3C]"
                        : "text-gray-700 hover:bg-green-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* MOBILE ACCOUNT LINKS */}
              <div className="border-t border-gray-100 pt-3 mt-3">
                {user ? (
                  <>
                    <Link
                      to="/account"
                      onClick={closeMobile}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-semibold"
                    >
                      <UserRound size={19} />
                      My Profile
                    </Link>

                    {user.role === "admin" && (
                      <Link
                        to="/admin"
                        onClick={closeMobile}
                        className="block px-4 py-3 text-sm font-semibold"
                      >
                        Admin Dashboard
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm font-semibold text-red-600"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMobile}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-semibold"
                  >
                    <UserRound size={19} />
                    Login / Register
                  </Link>
                )}

                {/* WISHLIST */}
                <Link
                  to="/account?tab=wishlist"
                  onClick={closeMobile}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold"
                >
                  <Heart size={19} />
                  Wishlist
                </Link>

                {/* CART */}
                <Link
                  to="/cart"
                  onClick={closeMobile}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold"
                >
                  <ShoppingCart size={19} />
                  Cart ({cartCount})
                </Link>

                {/* CONTACT */}
                <a
                  href="tel:+918954176451"
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-[#087C3C]"
                >
                  <Phone size={19} />
                  +91 8954176451
                </a>

                <a
                  href="mailto:support@samriddhienterprises.in"
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-gray-700"
                >
                  <Mail size={19} />
                  Contact Support
                </a>
              </div>

              {/* SERVICE HIGHLIGHTS */}
              <div className="bg-green-50 rounded-xl p-4 text-xs text-green-900 space-y-3">
                <p className="flex items-center gap-2">
                  <Truck size={16} />
                  Pan India Delivery
                </p>

                <p className="flex items-center gap-2">
                  <ShieldCheck size={16} />
                  Quality Assurance
                </p>

                <p className="flex items-center gap-2">
                  <Headset size={16} />
                  Customer Support
                </p>
              </div>
            </div>
          </div>
        )}
      </header>
    );
}
