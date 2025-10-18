import React, { useState } from "react";
import { navlinks } from "../constants/index.js";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-black text-white flex justify-between items-center p-4 mx-10 relative">
      {/* Logo */}
      <img src="/logo.svg" alt="Apple logo" className="h-6" />

      {/* Desktop Nav */}
      <ul className="hidden md:flex gap-8 justify-center items-center">
        {navlinks.map(({ label }) => (
          <li key={label}>
            <a
              href={`#${label.toLowerCase()}`}
              className="hover:text-gray-300 transition-colors duration-200"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Icons + Burger */}
      <div className="flex items-center gap-4">
        <button>
          <img src="/search.svg" alt="Search" className="w-5 h-5" />
        </button>
        <button>
          <img src="/cart.svg" alt="Cart" className="w-5 h-5" />
        </button>

        {/* Hamburger (visible on mobile only) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none transition-transform"
        >
          {menuOpen ? (
            // X icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu (Tailwind Animation) */}
      <div
        className={`absolute top-full left-0 w-full bg-black border-t border-gray-700 md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center py-4 space-y-3">
          {navlinks.map(({ label }) => (
            <li key={label}>
              <a
                href={`#${label.toLowerCase()}`}
                className="text-gray-200 hover:text-white block py-2"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
