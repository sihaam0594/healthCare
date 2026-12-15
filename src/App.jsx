import React, { useState } from 'react';
import Header from './components/Header';
import BookingModal from './components/BookingModal';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Doctors from './components/Doctors';
import Blog from './components/Blog';
import Footer from './components/Footer';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header onOpenModal={() => setIsModalOpen(true)} />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Doctors />
        <Blog />
      </main>
      <Footer onOpenBooking={() => setIsModalOpen(true)} />
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}