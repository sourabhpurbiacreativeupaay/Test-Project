
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold font-serif mb-6 block">
              Creative <span className="text-emerald-700">Upaay</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Designing the future for world-class startups. We turn vision into digital reality with strategy-led design.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><Link to="/services" className="hover:text-emerald-700 transition-colors">Services</Link></li>
              <li><Link to="/work" className="hover:text-emerald-700 transition-colors">Portfolio</Link></li>
              <li><Link to="/about" className="hover:text-emerald-700 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-700 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>Brand Identity</li>
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>Digital Strategy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>hello@creativeupaay.com</li>
              <li>+91 98765 43210</li>
              <li>Bangalore, India</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-gray-400 text-xs">
          <p>© {new Date().getFullYear()} Creative Upaay. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-emerald-700 transition-colors">Instagram</a>
            <a href="#" className="hover:text-emerald-700 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-emerald-700 transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
