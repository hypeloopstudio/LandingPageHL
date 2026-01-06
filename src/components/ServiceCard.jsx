import React from 'react';

const ServiceCard = ({ title, icon, onClick, active = false }) => {
    return (
        <div
            onClick={onClick}
            className={`
        group relative p-6 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden
        ${active ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/10 border hover:border-white/30 hover:bg-white/10'}
      `}
        >
            <div className="relative z-10 flex flex-col items-start gap-4">
                {/* Icon Container with Gradient */}
                <div className={`
          p-3 rounded-lg bg-gradient-to-br from-white/10 to-white/5 
          group-hover:scale-110 transition-transform duration-300
        `}>
                    <div className="text-3xl text-gradient">
                        {icon}
                    </div>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-all">
                    {title}
                </h3>

                <div className="w-8 h-1 bg-white/20 rounded-full group-hover:w-full group-hover:bg-gradient-to-r from-accent-pink to-accent-cyan transition-all duration-500" />
            </div>

            {/* Background Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-pink/10 via-transparent to-accent-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
        </div>
    );
};

export default ServiceCard;
