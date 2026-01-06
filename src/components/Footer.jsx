import React from 'react';
import { Instagram, Linkedin, MessageCircle, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 py-12 mt-20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold text-white mb-2">
                            Hype<span className="text-gradient">Loop</span>
                        </h2>
                        <p className="text-sm text-gray-500 max-w-xs">
                            Marketing Viral, Branding y Automatización para la próxima generación de negocios.
                        </p>
                    </div>

                    {/* Socials */}
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-accent-pink transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-accent-blue transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-accent-purple transition-colors"><MessageCircle size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Mail size={20} /></a>
                    </div>

                    {/* Legal / Copyright */}
                    <div className="text-center md:text-right text-xs text-gray-600">
                        <p>&copy; {new Date().getFullYear()} HypeLoop Agency.</p>
                        <div className="flex gap-4 mt-2 justify-center md:justify-end">
                            <a href="#" className="hover:text-gray-400">Privacidad</a>
                            <a href="#" className="hover:text-gray-400">Términos</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
