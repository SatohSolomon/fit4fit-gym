
import React from 'react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Starter',
      price: '45,000',
      features: ['Basic Gym Access', '2 Group Classes/Month', 'Mobile App Access', 'Free Consultation'],
      recommended: false
    },
    {
      name: 'Professional',
      price: '85,000',
      features: ['Unlimited Access', 'All Group Classes', 'Biometric Analysis', 'Nutritional Guide', '1 Personal Training/Month'],
      recommended: true
    },
    {
      name: 'Elite',
      price: '150,000',
      features: ['All Pro Features', 'Weekly PT Sessions', 'Spa & Sauna Access', 'Towel Service', 'V-VIP Lounge'],
      recommended: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-accent/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-5xl font-bold uppercase mb-4">Membership Plans</h2>
          <p className="text-gray-400">Choose the plan that fits your ambition and lifestyle.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative p-10 rounded-3xl border ${plan.recommended ? 'border-primary bg-secondary' : 'border-white/10 bg-black/40'} flex flex-col`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-secondary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Best Value
                </div>
              )}
              <div className="mb-8">
                <h3 className="font-heading text-2xl font-bold uppercase mb-2">{plan.name}</h3>
                <div className="flex items-baseline flex-wrap">
                  <span className="text-2xl font-bold mr-1">MWK</span>
                  <span className="text-5xl font-extrabold">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center space-x-3 text-sm text-gray-300">
                    <i className="fas fa-check text-primary"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest transition-all ${plan.recommended ? 'bg-primary text-secondary hover:bg-yellow-400' : 'bg-white/10 hover:bg-white/20'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
