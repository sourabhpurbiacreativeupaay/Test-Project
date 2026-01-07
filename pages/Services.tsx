
import React from 'react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const offerings = [
    {
      title: 'Brand Strategy & Identity',
      desc: 'We define the core of your brand and translate it into a visual identity that resonates. This isn\'t just a logo; it\'s your startup\'s personality.',
      items: ['Logo Design', 'Visual Guidelines', 'Brand Voice', 'Marketing Collateral'],
      image: 'https://picsum.photos/seed/branding/800/600'
    },
    {
      title: 'UI/UX Interface Design',
      desc: 'User-centric design that converts. We map user journeys and create stunning interfaces that make using your product feel natural and delightful.',
      items: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      image: 'https://picsum.photos/seed/uiux/800/600'
    },
    {
      title: 'Frontend Development',
      desc: 'Clean, lightning-fast code. We specialize in React.js and modern stacks to ensure your digital experience is as robust as it is beautiful.',
      items: ['React Development', 'SEO Optimization', 'Performance Tuning', 'CMS Integration'],
      image: 'https://picsum.photos/seed/dev/800/600'
    }
  ];

  return (
    <div className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-bold mb-8">Specialized solutions for startups.</h1>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto">
          We focus on the intersections of strategy, design, and technology to help you win from day one.
        </p>
      </div>

      <div className="space-y-48">
        {offerings.map((service, index) => (
          <div key={service.title} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1 space-y-8">
              <h2 className="text-4xl font-bold leading-tight">{service.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{service.desc}</p>
              <div className="grid grid-cols-2 gap-4">
                {service.items.map(item => (
                  <div key={item} className="flex items-center space-x-2 text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <img src={service.image} alt={service.title} className="rounded-3xl shadow-2xl shadow-gray-200 w-full object-cover aspect-[4/3]" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-48 text-center bg-gray-50 rounded-[3rem] p-16">
        <h3 className="text-3xl font-bold mb-6">Need a custom solution?</h3>
        <p className="text-gray-500 mb-10 max-w-xl mx-auto">Tell us about your specific requirements and we'll draft a custom scope of work for your project.</p>
        <Link to="/contact" className="bg-gray-900 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-800 transition-all">
          Let's Talk Shop
        </Link>
      </div>
    </div>
  );
};

export default Services;
