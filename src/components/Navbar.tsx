"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Guests", href: "#guests" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = !isMenuOpen ? "hidden" : "";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "navbar-glass py-3" : "bg-transparent py-4"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Empty spacer for layout balance */}
            <div className="flex-shrink-0 w-10 sm:w-12" />

            {/* Desktop Navigation - Center */}
            <div className="hidden md:flex items-center justify-center flex-1 px-8">
              <div className="flex items-center space-x-8">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-[#d4c5a9] hover:text-[#c9a227] transition-colors duration-300 underline-reveal text-sm tracking-widest uppercase"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop Action Buttons - Right */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="#register"
                className="btn-magical text-xs"
              >
                Register
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center space-y-1.5 group"
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-[#c9a227] transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
              />
              <span
                className={`w-6 h-0.5 bg-[#c9a227] transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""
                  }`}
              />
              <span
                className={`w-6 h-0.5 bg-[#c9a227] transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden mobile-menu-overlay">
          {/* Dark overlay */}
          <div
            className="absolute inset-0 bg-[#050508]/95 backdrop-blur-md"
            onClick={closeMenu}
          />

          {/* Menu Content */}
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-gradient-to-b from-[#0d1321] to-[#050508] mobile-menu-content border-l border-[rgba(201,162,39,0.1)]">
            <div className="flex flex-col h-full pt-24 px-8">
              {/* Navigation Links */}
              <nav className="flex flex-col space-y-6">
                {navItems.map((item, index) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="text-[#d4c5a9] hover:text-[#c9a227] transition-colors duration-300 text-xl tracking-widest uppercase"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Action Button */}
              <div className="mt-auto mb-12">
                <a
                  href="#register"
                  onClick={closeMenu}
                  className="btn-magical block text-center w-full"
                >
                  Register Now
                </a>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-8 left-8 right-8 border-t border-[rgba(201,162,39,0.1)] pt-4">
                <p className="text-[#8b7355] text-xs tracking-wider text-center">
                  UDHAYAM 2K26
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

