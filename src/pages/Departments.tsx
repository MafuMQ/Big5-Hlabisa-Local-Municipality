import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Wallet, Heart, Settings, Map, Mail } from 'lucide-react';
import { DEPARTMENTS } from '../constants';
import { Hero } from '../components/Hero';

const getIcon = (name: string) => {
  switch(name) {
    case 'Shield': return <Shield size={32} />;
    case 'Users': return <Users size={32} />;
    case 'Wallet': return <Wallet size={32} />;
    case 'Heart': return <Heart size={32} />;
    case 'Settings': return <Settings size={32} />;
    case 'Map': return <Map size={32} />;
    default: return <Shield size={32} />;
  }
};

export const Departments: React.FC = () => {
  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="OUR DEPARTMENTS" 
        subtitle="Dedicated teams working across various sectors to provide essential services and drive development in Big5 Hlabisa."
        bgImage="https://picsum.photos/seed/departments/1920/1080"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEPARTMENTS.map((dept) => (
            <motion.div 
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-caput/5 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-olive/10 text-olive flex items-center justify-center mb-6 group-hover:bg-olive group-hover:text-paper transition-colors duration-300">
                {getIcon(dept.icon)}
              </div>
              <h3 className="text-2xl font-bold text-caput mb-4">{dept.name}</h3>
              <p className="text-caput/60 text-sm mb-8 leading-relaxed">
                {dept.description}
              </p>
              
              <div className="space-y-4 pt-6 border-t border-caput/5">
                <div className="flex items-center text-sm">
                  <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center mr-3 border border-caput/5">
                    <Users size={14} className="text-caput/60" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-caput/40 font-bold">Head of Dept</p>
                    <p className="font-bold text-caput">{dept.head}</p>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center mr-3 border border-caput/5">
                    <Mail size={14} className="text-caput/60" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-caput/40 font-bold">Email Address</p>
                    <p className="text-olive font-medium">{dept.email}</p>
                  </div>
                </div>
              </div>
              
              <button className="mt-8 w-full py-3 rounded-xl bg-paper text-caput/60 font-bold text-sm hover:bg-olive hover:text-paper transition-all border border-caput/5">
                View Department Details
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
