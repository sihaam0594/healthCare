import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header({ onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#36ae9a] text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-tight">
          WellnessVista.
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#home" className="hover:text-[#dd8036] transition">
            Home
          </a>
          <a href="#about" className="hover:text-[#dd8036] transition">
            About Us
          </a>
          <a href="#services" className="hover:text-[#dd8036] transition">
            Services
          </a>
          <a href="#doctors" className="hover:text-[#dd8036] transition">
            Doctors
          </a>
          <a href="#blog" className="hover:text-[#dd8036] transition">
            Blog
          </a>
        </nav>

        {/* Desktop Contact Button */}
        <div className="hidden md:block">
          <button
            type="button"
            onClick={onOpenModal}
            className="bg-[#dd8036] hover:bg-[#c86f28] text-white text-sm font-medium px-4 py-2 rounded transition cursor-pointer"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          className="md:hidden text-white focus:outline-none cursor-pointer"
        >
          {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#36ae9a] border-t border-white/15 px-6 py-5 flex flex-col items-center gap-4 text-base font-medium">
          <a href="#home" onClick={closeMenu} className="hover:text-[#dd8036]">
            Home
          </a>
          <a href="#about" onClick={closeMenu} className="hover:text-[#dd8036]">
            About Us
          </a>
          <a href="#services" onClick={closeMenu} className="hover:text-[#dd8036]">
            Services
          </a>
          <a href="#doctors" onClick={closeMenu} className="hover:text-[#dd8036]">
            Doctors
          </a>
          <a href="#blog" onClick={closeMenu} className="hover:text-[#dd8036]">
            Blog
          </a>
          <button
            type="button"
            onClick={() => {
              closeMenu();
              onOpenModal();
            }}
            className="bg-[#dd8036] hover:bg-[#c86f28] text-white text-sm font-medium px-6 py-2 rounded transition cursor-pointer mt-1"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}