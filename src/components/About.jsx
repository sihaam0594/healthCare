import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-3xl font-bold text-gray-900">About Us</h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            At WellnessVista, we are dedicated to providing high-quality healthcare services
             that put your health and wellbeing first.
             Our mission is to make healthcare accessible, comfortable, and reliable for everyone.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
           Our team of experienced doctors and healthcare professionals works together to provide
            personalized medical care. We believe that every patient deserves attention, 
           respect, and the best possible treatment.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            At WellnessVista, your health is our greatest priority. 
            We are committed to building a healthier community through compassionate care, modern medical solutions,
             and trusted healthcare services.
          </p>
        </div>

        <div className="lg:col-span-6">
          <img
            src="https://plus.unsplash.com/premium_photo-1661281397737-9b5d75b52beb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Medical team"
            className="w-full h-72 sm:h-80 object-cover rounded-md shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}