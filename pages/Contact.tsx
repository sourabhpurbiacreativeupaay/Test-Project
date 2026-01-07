
import React from 'react';
import ContactForm from '../components/ContactForm.tsx';

const Contact: React.FC = () => {
  return (
    <div className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">Let's build your <span className="text-emerald-700 italic">next big thing.</span></h1>
          <p className="text-xl text-gray-500 mb-12 leading-relaxed">
            Ready to scale? Have a question? Or just want to say hi? We'd love to hear from you. Fill out the form or reach us via any of the channels below.
          </p>

          <div className="space-y-12">
            <div>
              <h4 className="font-bold text-gray-900 mb-4 text-lg">Direct Contact</h4>
              <p className="text-gray-600 text-lg">hello@creativeupaay.com</p>
              <p className="text-gray-600 text-lg">+91 98765 43210</p>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-4 text-lg">Our Location</h4>
              <p className="text-gray-600 text-lg">
                Indiranagar, Bangalore<br />
                Karnataka, 560038
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-4 text-lg">Follow Us</h4>
              <div className="flex gap-6">
                {['Dribbble', 'LinkedIn', 'Instagram'].map(social => (
                  <a key={social} href="#" className="text-emerald-700 font-bold hover:underline transition-all">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;
