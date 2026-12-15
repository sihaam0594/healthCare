import React, { useState, useEffect } from 'react';

export default function BookingModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
  });
  const [booked, setBooked] = useState(false);

  const handleClose = () => {
    setBooked(false);
    setForm({ name: '', address: '', email: '', phone: '' });
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-md w-full max-w-md p-6 shadow-2xl"
      >
        <h2 className="text-center text-lg font-bold text-gray-800 mb-4">
          Book Now
        </h2>

        {booked ? (
          <div className="text-center py-6 space-y-4">
            <p className="text-sm font-semibold text-[#2ea896]">
              Appointment booked successfully for {form.name || 'patient'}!
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2 rounded text-xs font-semibold bg-red-500 text-white hover:bg-red-600 cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#2ea896]"
            />
            <input
              type="text"
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              placeholder="Your Address"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#2ea896]"
            />
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#2ea896]"
            />
            <input
              type="tel"
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone No"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#2ea896]"
            />

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="submit"
                className="px-4 py-2 rounded text-xs font-semibold bg-[#2ea896] hover:bg-[#248b7c] text-white transition cursor-pointer"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded text-xs font-semibold bg-red-500 hover:bg-red-600 text-white transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}