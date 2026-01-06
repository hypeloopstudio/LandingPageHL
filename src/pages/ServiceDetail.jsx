import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import { services } from '../data/content';
import { ArrowLeft } from 'lucide-react';

const ServiceDetail = () => {
    const { id } = useParams();
    const service = services.find(s => s.id === id);

    if (!service) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Servicio no encontrado</h2>
                    <Link to="/" className="text-accent-pink hover:underline">Volver al inicio</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-black text-white min-h-screen">
            <Header />

            <main className="pt-32 pb-20 container mx-auto px-6">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} /> Volver
                </Link>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Info Side */}
                    <div className="animate-fade-in">
                        <div className="inline-block p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 text-accent-cyan">
                            {service.icon}
                        </div>

                        <h1 className="text-5xl font-bold mb-6">
                            {service.title.split(' ')[0]} <span className="text-gradient">{service.title.split(' ').slice(1).join(' ')}</span>
                        </h1>

                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            {service.description}
                        </p>

                        <div className="bg-white/5 p-6 rounded-xl border-l-4 border-accent-pink">
                            <h3 className="font-bold text-white mb-2">¿En qué consiste?</h3>
                            <p className="text-gray-400">
                                {service.detail}
                            </p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="sticky top-32 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="bg-gradient-to-br from-white/5 to-transparent p-1 rounded-2xl">
                            <div className="bg-black/80 rounded-xl p-6 backdrop-blur-xl">
                                <h3 className="text-xl font-bold mb-4">Solicitar Presupuesto</h3>
                                <p className="text-sm text-gray-400 mb-6">Completa el formulario y recibe una propuesta para {service.title}.</p>
                                <ContactForm serviceInterest={service.title} />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ServiceDetail;
