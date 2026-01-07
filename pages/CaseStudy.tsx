
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projects } from './Work.tsx';

const caseStudyData: Record<string, any> = {
  'pulse-health': {
    overview: "Pulse Health is a revolutionary health-tech startup aiming to simplify diagnostic tracking for chronic patients. They needed a brand that felt clinical yet approachable.",
    challenge: "The primary challenge was translating complex medical data into a simplified, user-friendly interface that wouldn't overwhelm non-technical users, particularly seniors.",
    solution: "We developed a clean, high-contrast UI with large typography and clear visual cues. The brand identity utilized soft emerald and slate tones to evoke trust and calm.",
    impact: "Post-launch, Pulse Health saw a 40% increase in daily active users and secured a Series A funding of $12M based on the strength of their product experience.",
    details: [
      { label: 'Role', value: 'Lead Design & Strategy' },
      { label: 'Timeline', value: '4 Months' },
      { label: 'Platform', value: 'iOS & Android' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  'nexus-crm': {
    overview: "Nexus CRM provides sales teams with an AI-driven automation platform. Their existing tool was powerful but visually outdated and difficult to navigate.",
    challenge: "We needed to redesign the entire dashboard ecosystem without breaking the mental model of existing high-power users, while attracting modern SaaS teams.",
    solution: "A modular, component-based design system was built from scratch. We introduced 'Actionable Insights' cards that used predictive AI to highlight the next best steps for sales reps.",
    impact: "The redesign led to a 25% reduction in churn and a 60% improvement in onboarding speed for new client organizations.",
    details: [
      { label: 'Role', value: 'UI/UX Redesign' },
      { label: 'Timeline', value: '6 Months' },
      { label: 'Platform', value: 'Web Dashboard' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  'vertex-ai': {
    overview: "Vertex AI is a data-science platform that helps companies build custom LLMs. They needed a high-performance landing page and documentation site.",
    challenge: "The technology is dense. The website needed to explain complex AI concepts to both developers and C-suite executives simultaneously.",
    solution: "We used 'Progressive Disclosure' on the landing page—starting with high-level value propositions and allowing technical deep-dives as the user scrolls.",
    impact: "Conversion rates for demo requests increased by 3.5x within the first month of the new site going live.",
    details: [
      { label: 'Role', value: 'Web Development' },
      { label: 'Timeline', value: '2 Months' },
      { label: 'Stack', value: 'React + Three.js' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1620712943543-bcc46386ca00?auto=format&fit=crop&q=80&w=1200'
    ]
  }
};

const CaseStudy: React.FC = () => {
  const { projectId } = useParams();
  const project = projects.find(p => p.id === projectId);
  const data = projectId ? caseStudyData[projectId] : null;

  if (!project) return <Navigate to="/work" />;

  // Default mock data for projects not fully detailed in caseStudyData
  const displayData = data || {
    overview: `${project.title} is a key project where we pushed the boundaries of ${project.category}.`,
    challenge: "Addressing market saturation and creating a unique brand voice in a crowded digital landscape.",
    solution: "A custom-tailored strategy focused on user empathy and technical excellence.",
    impact: "The project exceeded all initial KPIs and set a new standard for the client's digital presence.",
    details: [
      { label: 'Service', value: project.category },
      { label: 'Client', value: project.title },
      { label: 'Year', value: '2024' }
    ],
    gallery: [project.img, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200']
  };

  return (
    <div className="pb-32">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 lg:px-8 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <Link to="/work" className="inline-flex items-center text-emerald-700 font-semibold mb-12 hover:translate-x-[-4px] transition-transform">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Work
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <div>
              <p className="text-emerald-700 uppercase tracking-widest text-xs font-bold mb-4">{project.category}</p>
              <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-8 leading-none tracking-tight">
                {project.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-12 border-l border-gray-200 pl-8 lg:pl-16 mb-4">
              {displayData.details.map((item: any) => (
                <div key={item.label}>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">{item.label}</p>
                  <p className="text-gray-900 font-semibold text-lg">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Image */}
      <section className="px-6 lg:px-8 -mt-12">
        <div className="max-w-7xl mx-auto">
          <img src={displayData.gallery[0]} alt={project.title} className="w-full rounded-[3rem] shadow-2xl object-cover h-[40vh] md:h-[70vh]" />
        </div>
      </section>

      {/* Content */}
      <section className="pt-32 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-bold sticky top-32">The Deep Dive</h2>
          </div>
          <div className="lg:col-span-8 space-y-24">
            <div>
              <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-widest mb-6">Overview</h3>
              <p className="text-2xl text-gray-600 leading-relaxed font-light">{displayData.overview}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-widest mb-6">The Challenge</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{displayData.challenge}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-widest mb-6">The Solution</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{displayData.solution}</p>
              </div>
            </div>

            <div className="bg-emerald-700 rounded-3xl p-12 text-white">
              <h3 className="text-sm font-bold text-emerald-50 uppercase tracking-widest mb-6">The Impact</h3>
              <p className="text-3xl font-bold leading-tight">{displayData.impact}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Gallery */}
      <section className="pt-32 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-[3rem] overflow-hidden">
          <img src={displayData.gallery[1]} alt="Work detail" className="w-full h-auto" />
        </div>
      </section>

      {/* Footer CTA */}
      <section className="mt-48 text-center px-6">
        <h2 className="text-4xl font-bold mb-8">Inspired by this project?</h2>
        <Link to="/contact" className="bg-gray-900 text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-emerald-800 transition-all inline-block shadow-xl">
          Start Your Project
        </Link>
      </section>
    </div>
  );
};

export default CaseStudy;
