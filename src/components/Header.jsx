import React, { useState } from 'react';
import Button from './Button';
import logo from '../assets/logo.png';
import { Menu, X } from 'lucide-react';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const navLinks = [
        { name: 'Servicios', href: '#servicios' },
        { name: 'Packs', href: '#packs' },
        { name: 'Contacto', href: '#contacto' }
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/80 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer relative z-50" onClick={() => window.scrollTo(0, 0)}>
                    <img src={logo} alt="HypeLoop" className="h-10 md:h-12 w-auto object-contain" />
                </div>

                {/* Navigation - Desktop */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-widest"
                        >
                            {item.name}
                        </a>
                    ))}
                    <Button variant="primary" onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
                        Auditoría Gratuita
                    </Button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white relative z-50 p-2"
                    onClick={toggleMenu}
                    aria-label="Toggle Menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu Overlay */}
                <div className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                    <nav className="flex flex-col gap-8 text-center text-white">
                        {navLinks.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={toggleMenu}
                                className="text-2xl font-light uppercase tracking-widest hover:text-accent-pink transition-colors"
                            >
                                {item.name}
                            </a>
                        ))}
                        <div onClick={toggleMenu} className="mt-8">
                            <Button variant="primary" className="w-full text-lg px-8 py-3" onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
                                Auditoría Gratuita
                            </Button>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
