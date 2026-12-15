import React, { useState } from 'react';

const SERVICES_DATA = [
  {
    id: 'lab-test',
    title: 'LAB TEST',
    icon: '🧪',
    shortDesc:
      'Accurate laboratory testing to help detect health conditions and provide reliable medical results.',
    fullDesc:
      'Complete diagnostic blood panels, screenings, and fast laboratory reporting with clinical accuracy.',
  },
  {
    id: 'health-check',
    title: 'HEALTH CHECK',
    icon: '🛡️',
    shortDesc:
      'Lore amet consectetur adipisicing elit. Consectetur adipisicing elit. Quod fuga eligendi.',
    fullDesc:
      'Comprehensive preventive wellness evaluations tailored to your age, lifestyle, and health goals.',
  },
  {
    id: 'heart-health',
    title: 'HEART HEALTH',
    icon: '💚',
    shortDesc:
      'Regular health assessments to monitor your wellbeing and identify potential health concerns early.',
    fullDesc:
      'Cardiovascular assessments, blood pressure monitoring, and personalized heart care guidance.',
  },
];

export default function Services() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
            We provide comprehensive healthcare services designed
             to protect your health and improve your quality of life.
            </p>
          </div>
          <a
            href="#services"
            className="px-4 py-2 rounded text-xs font-semibold bg-[#e67e22] hover:bg-[#cf6d17] text-white transition shrink-0"
          >
            See Services
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const isOpen = expandedId === service.id;
            return (
              <div
                key={service.id}
                className="bg-white rounded-md border border-gray-100 p-8 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-3 cursor-pointer"
              >
                <div className="text-3xl mb-3">{service.icon}</div>
                <h3 className="text-xs font-bold tracking-wider uppercase text-gray-800">
                  {service.title}
                </h3>
                <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                  {isOpen ? service.fullDesc : service.shortDesc}
                </p>
                <button
                  onClick={() => setExpandedId(isOpen ? null : service.id)}
                  className="mt-4 text-xs text-blue-400 hover:text-[#2ea896] transition"
                >
                  {isOpen ? 'Show less' : 'Learn more'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}