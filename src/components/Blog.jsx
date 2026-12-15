import React from 'react';

const POSTS = [
  {
    id: 1,
    title: 'Understanding the Importance of Sleep',
    description: 'Discover how quality sleep improves your physical health, mental wellbeing, and daily energy.',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
    
  },
  {
    id: 2,
    title: 'The Heart-Healthy Diet',
    description: 'Learn about healthy food choices that support heart function and reduce the risk of heart disease.',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    title: 'Understanding Pediatric Vaccinations',
    description: 'Learn why childhood vaccinations are essential for protecting children against preventable diseases.',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 4,
    title: 'Navigating Mental Health',
    description: 'Explore simple ways to maintain emotional balance, manage stress, and improve mental wellbeing.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 5,
    title: 'The Importance of Regular Exercise',
    description: 'Discover how regular physical activity strengthens your body, boosts energy, and supports a healthy lifestyle.',
    image:
      'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 6,
    title: 'Skin Health 101',
    description: 'Discover essential skincare habits and simple tips to maintain healthy, glowing skin. Learn how proper hydration, sun protection, and daily skincare routines can keep your skin looking its best.',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=700&q=80',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Latest Health Articles</h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              Explore helpful health tips, expert advice, and the latest insights to support a healthier lifestyle.
            </p>
          </div>
          <a
            href="#blog"
            className="px-4 py-2 rounded text-xs font-semibold bg-[#e67e22] hover:bg-[#cf6d17] text-white transition shrink-0"
          >
            Our Articles
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-md border border-gray-100 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-5">
                <h3 className="text-sm font-bold text-gray-900">{post.title}</h3>
                <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                  {post.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}