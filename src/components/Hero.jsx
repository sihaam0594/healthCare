import React from 'react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[460px] flex items-center bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(20, 95, 86, 0.88) 0%, rgba(20, 95, 86, 0.65) 55%, rgba(20, 95, 86, 0.35) 100%), url('https://plus.unsplash.com/premium_photo-1681843126728-04eab730febe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="max-w-xl">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Empowering Health Choices for a Healthier Tomorrow
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-white/90 leading-relaxed">
           Your health deserves the best care. We provide trusted medical services,
            experienced doctors, and personalized healthcare
            to help you and your family live healthier, happier lives.
          </p>
          <a
            href="#services"
            className="inline-block mt-6 px-6 py-3 rounded text-sm font-semibold bg-[#e67e22] hover:bg-[#cf6d17] text-white transition"
          >
            See Our Services
          </a>
        </div>
      </div>
    </section>
  );
}