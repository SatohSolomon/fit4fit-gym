
import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Weight Lifting',
      desc: 'Expert-led sessions focusing on form and strength progression.',
      icon: 'fa-dumbbell',
      bg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'HIIT Training',
      desc: 'High-intensity interval training for maximum calorie burn.',
      icon: 'fa-fire',
      bg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Yoga & Pilates',
      desc: 'Improve flexibility and core stability in our calming studio space.',
      icon: 'fa-leaf',
      bg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-5xl font-bold uppercase mb-4">Our Premium Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Explore our wide range of fitness solutions tailored to help you reach your specific goals.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group relative h-96 overflow-hidden rounded-2xl shadow-xl">
              <img src={service.bg} alt={service.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="bg-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:-translate-y-2 duration-300">
                  <i className={`fas ${service.icon} text-secondary text-2xl`}></i>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-2 uppercase">{service.title}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
