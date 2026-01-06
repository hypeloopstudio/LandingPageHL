import React, { useState, useEffect } from 'react';
import Button from './Button';

const StickyMobileCTA = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past the hero (approx 600px)
            if (window.scrollY > 600) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 w-full p-4 z-40 md:hidden bg-gradient-to-t from-black via-black/90 to-transparent pb-8">
            <Button
                variant="primary"
                className="w-full shadow-xl shadow-accent-pink/20 animate-slide-up"
                onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
            >
                Solicitar Auditoría Gratuita
            </Button>
        </div>
    );
};

export default StickyMobileCTA;
