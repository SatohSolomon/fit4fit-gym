
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Solomon Satoh',
      role: 'Head Trainer',
      text: "Fitness isn't just a hobby; it's a lifestyle. At Fit4Fit, we provide the environment and the tools, but you bring the heart. I've seen lives change in these halls.",
      avatar: 'https://imgur.com/506zR56.png'
    },
    {
      name: 'Alex Rivera',
      role: 'Elite Runner',
      text: "Fit4Fit transformed my approach to strength training. The atmosphere is electric and the trainers actually care about your progress. The community is simply unmatched.",
      avatar: 'https://imgur.com/90dFp3O.png'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Entrepreneur',
      text: "As a busy professional, I need efficiency. The HIIT classes here are brutal but incredibly effective. Best 45 minutes of my day. I've reached goals I never thought possible.",
      avatar: 'https://imgur.com/ZHJ2OiL.png'
    }
  ];

  return (
    <section className="py-24 bg-black/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
            <h2 className="font-heading text-5xl font-bold uppercase mb-6 leading-tight">What Our <span className="text-primary">Members</span> Say</h2>
            <p className="text-gray-400 mb-8 font-light leading-relaxed">Join a community of thousands who have found their peak performance with our tailored programs and expert guidance.</p>
            <div className="flex space-x-4">
               <button className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                 <i className="fas fa-arrow-left group-hover:text-secondary"></i>
               </button>
               <button className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                 <i className="fas fa-arrow-right group-hover:text-secondary"></i>
               </button>
            </div>
          </div>

          <div className="lg:w-2/3 grid md:grid-cols-2 gap-8">
            {reviews.map((rev, idx) => (
              <div key={idx} className="glass p-10 rounded-[2rem] border border-white/5 relative flex flex-col h-full hover:border-primary/30 transition-all duration-500 transform hover:-translate-y-2">
                <div className="flex items-center space-x-5 mb-8">
                  <div className="relative">
                    <img 
                      src={rev.avatar} 
                      alt={rev.name} 
                      className="w-16 h-16 rounded-full border-2 border-primary object-cover grayscale hover:grayscale-0 transition-all duration-300" 
                    />
                    <div className="absolute -bottom-1 -right-1 bg-primary text-secondary w-6 h-6 rounded-full flex items-center justify-center text-[10px]">
                      <i className="fas fa-quote-left"></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg tracking-tight">{rev.name}</h4>
                    <p className="text-primary text-xs uppercase font-bold tracking-[0.2em]">{rev.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic leading-relaxed text-lg font-light flex-grow">"{rev.text}"</p>
                <div className="mt-8 flex text-primary gap-1">
                  {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star text-xs"></i>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
