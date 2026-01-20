
import React, { useState } from 'react';

const Classes: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Mon');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const schedule = {
    Mon: [
      { time: '07:00 AM', name: 'Body Building', trainer: 'John Doe' },
      { time: '09:00 AM', name: 'Yoga Flow', trainer: 'Sarah Smith' },
      { time: '05:00 PM', name: 'Crossfit', trainer: 'Mike Ross' },
    ],
    Tue: [
      { time: '07:00 AM', name: 'Power Lifting', trainer: 'Chris Pratt' },
      { time: '09:00 AM', name: 'Zumba Dance', trainer: 'Maria G.' },
      { time: '06:00 PM', name: 'Boxing', trainer: 'Rocky B.' },
    ],
    // Simplification for other days
    Wed: [{ time: '08:00 AM', name: 'Cardio Blast', trainer: 'Jessie W.' }],
    Thu: [{ time: '09:00 AM', name: 'Functional', trainer: 'Arnold S.' }],
    Fri: [{ time: '05:00 PM', name: 'HIIT Extreme', trainer: 'Lee M.' }],
    Sat: [{ time: '10:00 AM', name: 'Open Gym', trainer: 'Team' }],
  };

  return (
    <section id="classes" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-heading text-5xl font-bold uppercase mb-4">Class Schedule</h2>
            <p className="text-gray-400">Join our group classes for a collaborative and high-energy workout experience led by professionals.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {days.map(day => (
              <button
                key={day}
                onClick={() => setActiveTab(day)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === day ? 'bg-primary text-secondary' : 'bg-accent text-gray-400 hover:bg-white/10'}`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {(schedule[activeTab as keyof typeof schedule] || []).map((item, idx) => (
            <div key={idx} className="bg-accent hover:bg-white/5 transition-all p-6 rounded-xl flex flex-col md:flex-row justify-between items-center gap-6 group">
              <div className="flex items-center space-x-8">
                <span className="text-primary font-heading text-xl">{item.time}</span>
                <div>
                  <h4 className="text-2xl font-bold uppercase group-hover:text-primary transition-colors">{item.name}</h4>
                  <p className="text-gray-500 text-sm">Trainer: <span className="text-white">{item.trainer}</span></p>
                </div>
              </div>
              <button className="border border-primary text-primary px-6 py-2 rounded-lg font-bold hover:bg-primary hover:text-secondary transition-all">
                Join Class
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;
