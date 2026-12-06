import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { NavLink, Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import { ShieldCheck, Menu, X, ArrowUpRight } from "lucide-react";
import { getEventsListing } from "../db/neonService";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Silently pre-warm events in memory & IndexedDB 600ms after app mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      getEventsListing().catch(() => {});
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Close drawer on Escape and lock body scroll when open
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  // Prefetch events data on hover as well for immediate responsiveness
  const handleEventsPrefetch = () => {
    getEventsListing().catch(() => {});
  };

  const navLinks = [
    { to: "/", text: "Home" },
    { to: "/about", text: "About" },
    { to: "/events", text: "Events", onMouseEnter: handleEventsPrefetch },
    { to: "/connect", text: "Connect" },
    { to: "/newsletters", text: "Bulletins" },
    { to: "/hackathons", text: "Hackathons" },
  ];

  const mobileDrawer =
    isMenuOpen &&
    typeof document !== "undefined" &&
    createPortal(
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className="fixed inset-0 z-drawer bg-bg bg-editorial-grid flex flex-col justify-between p-5 sm:p-8 lg:hidden animate-fade-in overflow-y-auto min-h-[100dvh]"
        onClick={(e) => {
          if (e.target === e.currentTarget) setIsMenuOpen(false);
        }}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-line">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <img
                src={logo}
                alt="APSIT DevOps Club"
                className="h-10 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-base uppercase tracking-tight text-ink leading-none">
                  APSIT DevOps Club
                </span>
                <span className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted mt-1">
                  Dept. of IT · APSIT
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-accent hover:text-on-accent transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <nav
            className="flex flex-col divide-y divide-line py-4"
            aria-label="Mobile Navigation Links"
          >
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `min-h-[52px] flex items-center justify-between px-3 py-3.5 rounded-control transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-ink hover:bg-surface"
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <span className="font-display font-bold text-xs tracking-wider text-accent/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-display text-2xl sm:text-3xl">
                    {link.text}
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-ink-muted" aria-hidden="true" />
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="pt-5 border-t border-line space-y-4">
          <NavLink
            to="/admin"
            onClick={() => setIsMenuOpen(false)}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent px-6 py-3.5 font-body font-semibold text-xs uppercase tracking-[0.14em] hover:bg-accent-strong transition-colors shadow-navy-sm"
          >
            <ShieldCheck size={17} aria-hidden="true" />
            <span>Admin</span>
          </NavLink>
          <p className="text-tagline text-xs text-center text-ink-muted">
            A. P. Shah Institute of Technology · Department of IT
          </p>
        </div>
      </div>,
      document.body
    );

  return (
    <header id="main-navbar" className="w-full sticky top-0 z-sticky">
      <div className="bg-bg/95 backdrop-blur-md border-b border-line">
        <div className="container-shell flex items-center justify-between h-16 sm:h-20 py-2">
          {/* Brand Area (Left) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-control shrink-0"
          >
            <img
              src={logo}
              alt="APSIT DevOps Space Logo"
              className="h-10 sm:h-14 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-base sm:text-xl uppercase tracking-tight text-ink leading-none">
                APSIT DevOps Club
              </span>
              <span className="font-body text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted mt-1">
                Dept. of IT · APSIT
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Center) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onMouseEnter={link.onMouseEnter}
                className={({ isActive }) =>
                  `relative py-2 font-body font-semibold text-xs uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
                    isActive
                      ? "text-accent after:scale-x-100"
                      : "text-ink-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                  } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-accent after:origin-left after:transition-transform after:duration-200`
                }
              >
                {link.text}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `hidden lg:inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-body font-semibold text-xs uppercase tracking-[0.12em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-accent-strong text-on-accent ring-2 ring-accent-bright"
                    : "bg-accent text-on-accent hover:bg-accent-strong shadow-navy-sm"
                }`
              }
            >
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Admin</span>
            </NavLink>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-accent hover:text-on-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileDrawer}
    </header>
  );
}
