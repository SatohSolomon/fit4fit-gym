
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative group">
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800" 
                alt="Trainer" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <p className="font-heading text-4xl font-bold uppercase tracking-tighter">10+ Years</p>
                <p className="text-primary font-bold uppercase tracking-widest text-xs">Of Experience</p>
              </div>
            </div>
            {/* Background decorative elements */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -top-10 -right-10 w-full h-full border border-white/10 rounded-3xl -z-0 transform translate-x-4 translate-y-4"></div>
          </div>

          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-1 border border-primary/30 rounded-full mb-6">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">The Fit4Fit Story</span>
            </div>
            <h2 className="font-heading text-5xl md:text-7xl font-bold uppercase mb-8 leading-[0.9] tracking-tighter">
              Defining The <span className="text-primary italic">Standard</span> Of Excellence
            </h2>
            <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed font-light">
              Founded on the principles of science-backed training and community support, Fit4Fit provides a sanctuary for those who want to push their limits. We aren't just a gym; we are a growth engine for human potential.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                { title: 'Modern Gear', icon: 'fa-dumbbell' },
                { title: 'Pro Coaching', icon: 'fa-user-tie' },
                { title: 'Body Tracking', icon: 'fa-chart-line' },
                { title: '24/7 Support', icon: 'fa-clock' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-primary border border-white/5">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <span className="text-white font-bold uppercase tracking-widest text-sm">{item.title}</span>
                </div>
              ))}
            </div>

            <button className="bg-white text-secondary px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-xl hover:-translate-y-1">
              Read Our Full Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
