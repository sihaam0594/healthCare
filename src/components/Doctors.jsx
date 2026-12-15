import React, { useState } from 'react';

const DOCTORS_LIST = [
  {
    name: 'Dr. Serena Mitchell',
    specialty: 'Orthopedic Surgeon',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dr. Julian Bennett',
    specialty: 'Cardiologist',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dr. Camille Rodriguez',
    specialty: 'Pediatrician',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dr. Victor Nguyen',
    specialty: 'Neurologist',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dr. Ethan Carter',
    specialty: 'Dermatologist',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dr. Olivia Martinez',
    specialty: 'Gastroenterologist',
    image:
      'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Doctors() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? DOCTORS_LIST.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % DOCTORS_LIST.length);
  };

  const visibleCards = [0, 1, 2].map(
    (offset) => DOCTORS_LIST[(activeIndex + offset) % DOCTORS_LIST.length]
  );

  return (
    <section id="doctors" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Our Medical Specialists</h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
             Meet our experienced and dedicated medical professionals, committed to providing exceptional healthcare and personalized treatment for every patient.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous doctor"
              className="w-9 h-9 rounded bg-[#2ea896]/20 hover:bg-[#2ea896] hover:text-white text-[#2ea896] flex items-center justify-center transition"
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next doctor"
              className="w-9 h-9 rounded bg-[#2ea896]/20 hover:bg-[#2ea896] hover:text-white text-[#2ea896] flex items-center justify-center transition"
            >
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleCards.map((doc) => (
            <div
              key={doc.name}
              className="bg-white rounded-md border border-gray-100 shadow-sm overflow-hidden text-center"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="w-full h-52 object-cover object-top"
              />
              <div className="p-4">
                <h3 className="text-sm font-bold text-gray-900">{doc.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{doc.specialty}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-6">
          {DOCTORS_LIST.map((doc, idx) => (
            <button
              key={doc.name}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to doctor ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                activeIndex === idx ? 'w-4 bg-[#2ea896]' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}