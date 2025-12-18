import React from 'react';
import { BenefitProps } from '../types';

export const BenefitCard: React.FC<BenefitProps> = ({ title, description, icon, gradient }) => {
  return (
    <div className="card-tilt rotating-border relative group p-1 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 transition-all duration-300">
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-xl`} />
      <div className="relative h-full bg-slate-900/90 backdrop-blur-sm rounded-xl p-8 border border-white/10 flex flex-col items-start gap-4 group-hover:border-white/20 transition-all duration-300">
        <div className={`icon-bounce p-3 rounded-lg bg-gradient-to-br ${gradient} text-white shadow-lg transition-transform duration-300`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
          {title}
        </h3>
        <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
          {description}
        </p>
      </div>
    </div>
  );
};
