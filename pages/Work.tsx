
import React from 'react';
import { Link } from 'react-router-dom';

export const projects = [
  { id: 'pulse-health', title: 'Pulse Health', category: 'Branding + App', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800' },
  { id: 'nexus-crm', title: 'Nexus CRM', category: 'UI/UX Design', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
  { id: 'vertex-ai', title: 'Vertex AI', category: 'Web Development', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800' },
  { id: 'cloudly-store', title: 'Cloudly Store', category: 'E-commerce', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800' },
  { id: 'orbital-fin', title: 'Orbital Fin', category: 'Fintech Design', img: 'https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?auto=format&fit=crop&q=80&w=800' },
  { id: 'kinetik', title: 'Kinetik', category: 'Identity', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800' },
];

const Work: React.FC = () => {
  return (
    <div className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Crafting digital success stories.</h1>
          <p className="text-xl text-gray-500">A selection of our latest partnerships and creative explorations.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full border border-emerald-700 bg-emerald-50 text-emerald-700 text-sm font-medium transition-colors">All Work</button>
          <button className="px-6 py-2 rounded-full border border-gray-200 text-sm font-medium hover:border-emerald-700 transition-colors">Design</button>
          <button className="px-6 py-2 rounded-full border border-gray-200 text-sm font-medium hover:border-emerald-700 transition-colors">Code</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link to={`/work/${project.id}`} key={project.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-6 bg-gray-100">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <span className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{project.title}</h3>
            <p className="text-gray-500 uppercase text-xs tracking-widest font-semibold">{project.category}</p>
          </Link>
        ))}
      </div>
      
      <div className="mt-32 text-center">
        <p className="text-gray-500 italic mb-8">Looking for more? We've worked on over 50+ startup launches.</p>
        <button className="text-emerald-700 font-bold text-lg hover:underline underline-offset-8">Request full portfolio archive &rarr;</button>
      </div>
    </div>
  );
};

export default Work;
