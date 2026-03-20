import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
  title: string;
  subtitle?: string;
  bgImage: string;
}

export const Hero: React.FC<HeroProps> = ({ title, subtitle, bgImage }) => {
  return (
    <div className="relative h-[50vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Hero background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-paper">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-caput/40 backdrop-blur-sm p-10 rounded-3xl border border-paper/10 inline-block"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight max-w-3xl tracking-tighter uppercase">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-olive-light max-w-2xl font-medium leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};
