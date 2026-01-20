
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Happy Members', value: '1500+', icon: 'fa-users' },
    { label: 'Expert Trainers', value: '25+', icon: 'fa-user-ninja' },
    { label: 'Modern Classes', value: '40+', icon: 'fa-calendar-check' },
    { label: 'Awards Won', value: '12', icon: 'fa-trophy' },
  ];

  return (
    <section className="bg-accent py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-primary text-3xl mb-4 transition-transform group-hover:scale-110 duration-300">
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <h3 className="font-heading text-4xl font-bold mb-1">{stat.value}</h3>
              <p className="text-gray-400 uppercase tracking-tighter text-sm font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
