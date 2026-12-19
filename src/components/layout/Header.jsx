import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../../data/portfolioData';
import ThemeToggle from '../ui/ThemeToggle';

const navItems = [
  { id: 'about', name: 'About', href: '#about' },
  { id: 'work', name: 'Work', href: '#work' },
  { id: 'experience', name: 'Experience', href: '#experience' },
  { id: 'skills', name: 'Capabilities', href: '#skills' },
  { id: 'contact', name: 'Contact', href: '#contact' }
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const mobileMenuButtonRef = useRef(null);
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const computeActiveSection = () => {
      // Ignore intermediate scroll events while a nav click smooth-scrolls to its target
      if (Date.now() < clickLockUntilRef.current) return;

      const heroEl = document.getElementById('home');
      const headerHeight = 80;
      const activationLine = headerHeight + Math.min(200, window.innerHeight * 0.25);

      // Clear active underline whenever user is in the Hero section
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom > activationLine) {
          setActiveSection('');
          return;
        }
      } else if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }

      // Highlight Contact when scrolled to the very bottom of the page
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      // Evaluate sections in ACTUAL document order (top to bottom) so nav order can never cause mismatches
      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean)
        .sort(
          (a, b) =>
            a.getBoundingClientRect().top + window.scrollY -
            (b.getBoundingClientRect().top + window.scrollY)
        );

      let current = '';
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= activationLine) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    computeActiveSection();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        computeActiveSection();
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    const wasMobileOpen = isMobileMenuOpen;
    setIsMobileMenuOpen(false);

    if (!element) return;

    const scrollToTarget = () => {
      const headerOffset = 72;
      const top = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      // Lock scroll-spy briefly during smooth scroll so intermediate sections never flash active
      clickLockUntilRef.current = Date.now() + 850;
      setActiveSection(targetId);
      window.scrollTo({ top, behavior: 'smooth' });
      if (window.location.hash !== href) {
        window.history.replaceState(null, '', href);
      }
    };

    if (wasMobileOpen) {
      requestAnimationFrame(scrollToTarget);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-canvas/90 backdrop-blur-xl border-b border-hairline shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            clickLockUntilRef.current = Date.now() + 850;
            setActiveSection('');
            setIsMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.location.hash) {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
          }}
          className="inline-flex items-center shrink-0 py-1 text-ink transition-opacity hover:opacity-80"
          aria-label="Awais Waheed — Back to top"
        >
          <svg
            width="50"
            height="27"
            viewBox="0 0 50 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-6 sm:h-7 w-auto"
          >
            <path
              d="M12.744 8.37294e-07L24.984 26.46L20.412 26.46L12.492 8.28L4.536 26.46L0 26.46L12.204 7.90085e-07L12.744 8.37294e-07Z"
              fill="currentColor"
            />
            <path
              d="M27.744 26.46L39.984 0L35.412 3.99697e-07L27.492 18.18L19.536 1.78762e-06L15 2.18417e-06L27.204 26.46L27.744 26.46Z"
              fill="currentColor"
            />
            <path
              d="M37.744 26.46L49.984 0L45.412 3.99697e-07L37.492 18.18L29.536 1.78762e-06L25 2.18417e-06L37.204 26.46L37.744 26.46Z"
              fill="currentColor"
            />
            <circle cx="48" cy="24.46" r="2" fill="#2F60FF" />
          </svg>
        </a>

        {/* Tablet & Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-2.5 lg:px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
                  isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute inset-x-2.5 lg:inset-x-3.5 -bottom-0.5 h-[2px] bg-gradient-to-r from-accent-bright to-accent-cyan rounded-full"
                  />
                )}
              </a>
            );
          })}

          <div className="hidden lg:block w-px h-4 bg-hairline mx-2" aria-hidden="true" />

          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
          >
            CV
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <div className="ml-1.5">
            <ThemeToggle />
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="ml-2 inline-flex items-center px-3.5 lg:px-4 py-2 bg-btn-primary text-btn-primary-ink text-sm font-semibold rounded-full hover:bg-accent hover:text-white transition-colors duration-200 shadow-xs whitespace-nowrap"
          >
            Get in Touch
          </a>
        </nav>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-1.5">
          <ThemeToggle />
          <button
            ref={mobileMenuButtonRef}
            type="button"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full text-ink hover:bg-pill transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-full inset-x-0 z-50 bg-surface/95 backdrop-blur-xl border-b border-hairline shadow-xl"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center min-h-[48px] px-3 text-base font-medium rounded-xl transition-colors ${
                      isActive
                        ? 'bg-pill text-ink font-semibold'
                        : 'text-ink-secondary hover:text-ink hover:bg-pill/60'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}

              <div className="mt-3 pt-3 border-t border-hairline flex flex-col sm:flex-row gap-2.5">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="flex-1 inline-flex items-center justify-center min-h-[48px] px-5 bg-btn-primary text-btn-primary-ink text-sm font-semibold rounded-full"
                >
                  Get in Touch
                </a>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => window.setTimeout(() => setIsMobileMenuOpen(false), 120)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 bg-pill border border-hairline text-ink text-sm font-medium rounded-full"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
