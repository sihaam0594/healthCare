import React from 'react';

export default function Footer({ onOpenBooking }) {
  return (
    <footer  className="bg-[#2ea896] text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/20">
          <span className="text-lg font-semibold">WellnessVista</span>
          <div className="flex items-center gap-6 text-xs font-medium">
            <a href="#about" className="hover:text-[#dd8036] transition">About Us</a>
            <a href="#services" className="hover:text-[#dd8036] transition">Services</a>
            <button onClick={onOpenBooking} className="hover:text-[#dd8036] transition">
              Contact Us
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8 text-xs">
          <div>
            <h4 className="font-bold text-sm mb-2">WellnessVista</h4>
            <p className="text-white/85 leading-relaxed">
              Our team of experienced doctors, nurses, and specialists is dedicated to providing
              compassionate and personalized care for all ages.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-2">ABOUT</h4>
            <ul className="space-y-1.5 text-white/85">
              <li><a href="#about" className="hover:text-[#dd8036] transition">About</a></li>
              <li><a href="#services" className="hover:text-[#dd8036] transition">Services</a></li>
              <li><a href="#doctors" className="hover:text-[#dd8036] transition">Careers</a></li>
              <li><a href="#doctors" className="hover:text-[#dd8036] transition">Doctors</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-2">SERVICES</h4>
            <ul className="space-y-1.5 text-white/85">
              <li><a href="#services" className="hover:text-[#dd8036] transition">Lab Test</a></li>
              <li><a href="#services" className="hover:text-[#dd8036] transition">Health Check</a></li>
              <li><a href="#services" className="hover:text-[#dd8036] transition">Heart Health</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-2">Contact us</h4>
            <p className="text-white/85 leading-relaxed">
              321 Elm Street, Suite 400, Any Town, Springfield, IL 62704 United States
            </p>
            <p className="mt-2 text-white/90">support@gmail.com</p>
            <p className="mt-1 text-white/90">+252613457908</p>
          </div>
        </div>

        <div className="text-center text-[11px] text-white/80 pt-4 border-t border-white/15">
          copyright 2026 WellnessVista | All rights reserved
        </div>
      </div>
    </footer>
  );
}