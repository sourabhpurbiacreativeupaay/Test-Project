
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-32 mb-32">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-widest mb-8">
            The Creative Agency for Startups
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight text-balance">
            We build the <span className="text-emerald-700 italic">digital foundations</span> for tomorrow's unicorns.
          </h1>
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            High-impact branding, UI/UX design, and development for ambitious startups who want to stand out and scale fast.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-gray-900 text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-emerald-800 transition-all shadow-xl shadow-gray-200"
            >
              Start Your Project
            </Link>
            <Link
              to="/work"
              className="bg-white text-gray-900 px-10 py-5 rounded-full text-lg font-medium border border-gray-200 hover:border-emerald-700 transition-all"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm font-medium uppercase tracking-[0.2em]">Trusted by visionary founders</p>
        </div>
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {['Vertex', 'Cloudly', 'Pulse', 'Nexus', 'Orbital'].map((brand) => (
            <span key={brand} className="text-2xl font-bold text-gray-300 font-serif">{brand}</span>
          ))}
        </div>
      </section>

      {/* Services Sneak Peek */}
      <section className="bg-gray-50 py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Everything your startup needs to look world-class.
              </h2>
              <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                We don't just design; we strategize. From your first logo to a full-scale digital platform, we ensure every pixel serves a purpose.
              </p>
              <ul className="space-y-6">
                {[
                  { title: 'Brand Identity', desc: 'Crafting unique visual stories that stick.' },
                  { title: 'UI/UX Design', desc: 'Interfaces that your users will actually love.' },
                  { title: 'Web Development', desc: 'Clean, performant code that scales with you.' }
                ].map((s) => (
                  <li key={s.title} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{s.title}</h4>
                      <p className="text-gray-500">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/services" className="inline-block mt-12 text-emerald-700 font-bold hover:underline">
                Explore all services &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/design1/600/800" alt="Design showcase" className="rounded-3xl shadow-lg mt-8" />
              <img src="https://picsum.photos/seed/design2/600/800" alt="UI showcase" className="rounded-3xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="bg-emerald-700 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Ready to build something iconic?</h2>
            <p className="text-xl text-emerald-50 opacity-90 mb-12 max-w-2xl mx-auto">
              We're currently accepting new projects for Q3 2024. Let's discuss how we can help your startup.
            </p>
            <Link
              to="/contact"
              className="bg-white text-emerald-700 px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-100 transition-all inline-block"
            >
              Get a Free Quote
            </Link>
          </div>
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl -ml-32 -mb-32"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
