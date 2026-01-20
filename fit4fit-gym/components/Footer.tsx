
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="flex items-center space-x-2 mb-8">
              <div className="bg-primary p-1 rounded">
                <i className="fas fa-bolt text-secondary text-xl font-bold"></i>
              </div>
              <span className="font-heading text-2xl font-bold tracking-tighter uppercase">FIT<span className="text-primary">4</span>FIT</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Redefining fitness through science, discipline, and community. Join the movement and reach your ultimate peak performance.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'youtube'].map(social => (
                <a key={social} href="#" className="w-10 h-10 bg-accent hover:bg-primary hover:text-secondary transition-all rounded-full flex items-center justify-center text-gray-400">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-xl font-bold uppercase mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#classes" className="hover:text-primary transition-colors">Class Schedule</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Membership</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xl font-bold uppercase mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt mt-1 text-primary"></i>
                <span>Matawale Street, Zomba District<br />Easten Side, Malawi</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fas fa-phone text-primary"></i>
                <span>+265 (555) 000-FIT4</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fas fa-envelope text-primary"></i>
                <span>hello@fit4fit.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xl font-bold uppercase mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get fitness tips and gym updates directly in your inbox.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-accent border-none text-white px-4 py-3 rounded-l-lg w-full focus:ring-1 focus:ring-primary outline-none"
              />
              <button className="bg-primary text-secondary px-4 py-3 rounded-r-lg font-bold">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p>© 2025 Fit4Fit Gym. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
