
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
          alt="Gym Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-80"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl">
          <div className="flex items-center space-x-3 mb-6">
            <span className="w-12 h-[3px] bg-primary"></span>
            <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs sm:text-sm">Push Your Limits Every Day</span>
          </div>
          
          <h1 className="font-heading text-6xl md:text-9xl font-black uppercase leading-[0.85] mb-8 tracking-tighter">
            Train <span className="text-primary">Harder</span><br />
            <span className="text-transparent border-text" style={{ WebkitTextStroke: '1px white' }}>Live Stronger</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-2xl mb-12 max-w-2xl leading-relaxed font-light">
            Elevate your performance at <span className="text-white font-bold">Fit4Fit</span>. Experience world-class training, high-end equipment, and a community dedicated to excellence.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8">
            <button className="bg-primary text-secondary px-12 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.4)] transform hover:-translate-y-1">
              Start Transformation
            </button>
            <button className="glass border border-white/20 hover:border-primary px-12 py-5 rounded-full font-bold uppercase tracking-widest transition-all flex items-center justify-center">
              <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mr-3">
                <i className="fas fa-play text-primary text-xs ml-0.5"></i>
              </span>
              Watch Tour
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-primary/20 blur-[150px] rounded-full"></div>
    </section>
  );
};

export default Hero;
