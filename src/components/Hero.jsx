import React, { useEffect, useState } from 'react';
import Button from './Button';

const Hero = () => {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => setOffset(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Dynamic Background Elements */}
            <div
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-pink/20 rounded-full blur-[100px] animate-pulse"
                style={{ transform: `translate(${offset * 0.1}px, ${offset * 0.2}px)` }}
            />
            <div
                className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[120px]"
                style={{ transform: `translate(${-offset * 0.1}px, ${-offset * 0.1}px)` }}
            />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 backdrop-blur-sm animate-fade-in">
                    <span className="text-accent-cyan text-sm font-semibold tracking-wide uppercase">
                        Agencia de Growth Marketing
                    </span>
                </div>

                <h1 className="mb-8 animate-fade-in relative group max-w-5xl mx-auto">
                    <span className="block text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-4 leading-tight">
                        Escala tu facturación con estrategias basadas en datos
                    </span>
                    <span className="block text-xl md:text-2xl font-light text-gray-400 mt-6 max-w-3xl mx-auto">
                        Dejamos de lado las suposiciones. Aumentamos tu ROI en <span className="text-white font-medium">90 días</span> mediante sistemas de adquisición validados.
                    </span>
                    
                    {/* Glow effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-accent-pink/20 blur-[100px] -z-10 rounded-full mix-blend-screen" />
                </h1>

                {/* Golden Qualification Form */}
                <div className="max-w-md mx-auto mt-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <form 
                        className="flex flex-col sm:flex-row gap-2"
                        onSubmit={(e) => {
                            e.preventDefault();
                            document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
                            // Optional: Pre-fill message field or focus it
                        }}
                    >
                        <input 
                            type="text" 
                            placeholder="Tu sitio web o Instagram" 
                            className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-accent-cyan transition-all"
                            required
                        />
                        <Button variant="primary" className="whitespace-nowrap px-8 py-4 text-lg shadow-lg shadow-accent-pink/20">
                            Auditoría Gratuita
                        </Button>
                    </form>
                    <p className="mt-4 text-xs text-gray-500">
                        🔒 Análisis confidencial y sin compromiso.
                    </p>
                </div>

                {/* Social Proof Mini */}
                <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500" style={{ animationDelay: '0.4s' }}>
                    <span className="text-white/40 font-semibold text-sm uppercase tracking-widest">Confían en nosotros:</span>
                    {/* Placeholders for logos - replace with SVGs or images */}
                    <div className="h-6 w-24 bg-white/20 rounded"></div>
                    <div className="h-6 w-24 bg-white/20 rounded"></div>
                    <div className="h-6 w-24 bg-white/20 rounded"></div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
                <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white to-transparent" />
            </div>
        </section>
    );
};

export default Hero;
