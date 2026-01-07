
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-24 space-y-32">
      <section className="px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">Born to help startups thrive.</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Creative Upaay was founded on a simple realization: startups move fast, but most agencies are slow. Founders need a creative partner who can deliver high-quality work at speed.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              We've stripped away the corporate fluff to focus on what matters—delivering design and code that drives growth and builds trust from day one.
            </p>
          </div>
          <div className="relative">
             <img src="https://picsum.photos/seed/about-team/800/1000" alt="Our Workspace" className="rounded-3xl shadow-2xl" />
             <div className="absolute -bottom-12 -left-12 bg-white p-8 rounded-3xl shadow-xl hidden md:block max-w-xs border border-gray-50">
               <p className="text-3xl font-bold text-emerald-700 mb-2">50+</p>
               <p className="text-gray-500 font-medium leading-tight">Startups launched successfully into the market.</p>
             </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white py-32">
        <div className="px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core Philosophy</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We operate on three principles that guide every project we take on.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { title: 'Radical Clarity', desc: 'No jargon. No hidden costs. We communicate clearly and directly to ensure we stay aligned.' },
              { title: 'Quality First', desc: 'Speed never compromises quality. We pride ourselves on attention to detail in every pixel.' },
              { title: 'Outcome Driven', desc: 'We don\'t just make things look pretty; we design for results, conversions, and impact.' }
            ].map(v => (
              <div key={v.title} className="space-y-4">
                <h3 className="text-2xl font-bold text-emerald-400">{v.title}</h3>
                <p className="text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-8 max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">Work with humans, not a faceless agency.</h2>
        <p className="text-lg text-gray-600 mb-12">
          When you work with Creative Upaay, you get direct access to the designers and developers building your product. No middle-managers, no delays.
        </p>
        <div className="flex justify-center">
          <div className="flex -space-x-4">
            {[1, 2, 3, 4].map(i => (
              <img key={i} src={`https://i.pravatar.cc/150?u=${i}`} alt="Team Member" className="w-16 h-16 rounded-full border-4 border-white shadow-sm" />
            ))}
            <div className="w-16 h-16 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xl border-4 border-white shadow-sm">
              +6
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
