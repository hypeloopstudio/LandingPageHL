import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import ContactForm from '../components/ContactForm';
import { services, packs } from '../data/content';
import { CheckCircle } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-black text-white min-h-screen">
            <Header />

            <main>
                <Hero />

                {/* Services Section */}
                <section id="servicios" className="py-32 container mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold mb-6">Nuestros <span className="text-gradient">Servicios</span></h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            Soluciones digitales diseñadas para maximizar tu impacto y rentabilidad.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service) => (
                            <ServiceCard
                                key={service.id}
                                title={service.title}
                                icon={service.icon}
                                onClick={() => navigate(`/services/${service.id}`)}
                            />
                        ))}
                    </div>
                </section>

                {/* Why HypeLoop Section */}
                <section className="py-32 bg-white/5 border-y border-white/10">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            {[
                                { title: 'Visibilidad', desc: 'Haz que te vean millones.' },
                                { title: 'Profesionalismo', desc: 'Diseño de talla mundial.' },
                                { title: 'Eficiencia', desc: 'Ahorra horas cada día.' }
                            ].map((item, i) => (
                                <div key={i} className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-white">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Packs Section */}
                <section id="packs" className="py-32 container mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold mb-6">Packs <span className="text-gradient">Estratégicos</span></h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {packs.map((pack) => (
                            <div key={pack.id} className={`p-8 rounded-2xl border ${pack.highlight ? 'border-accent-pink bg-white/10' : 'border-white/10 bg-black/40'} relative`}>
                                {pack.highlight && <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-accent-pink to-accent-purple px-4 py-1 rounded-full text-xs font-bold uppercase">Más Popular</span>}
                                <h3 className="text-2xl font-bold mb-2">{pack.title}</h3>
                                <ul className="space-y-3 mb-8 text-left mt-6">
                                    {pack.features.map((feat, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                            <CheckCircle size={16} className="text-accent-cyan" /> {feat}
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors font-medium hover:scale-[1.02] active:scale-95 duration-200"
                                    onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
                                >
                                    Comenzar Ahora
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contacto" className="py-32 container mx-auto">
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">¿Listo para <br />el <span className="text-gradient">Hype?</span></h2>
                            <p className="text-gray-400 mb-8">
                                Déjanos tus datos y diseñaremos una propuesta a la medida de tus objetivos.
                            </p>

                            {/* Human Trust Element */}
                            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-pink to-accent-blue p-[2px]">
                                    <img
                                        src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix"
                                        alt="Founder"
                                        className="w-full h-full rounded-full bg-black object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-300 italic mb-2">
                                        "No te venderemos humo. Si no podemos ayudarte a crecer, te lo diremos en la primera llamada."
                                    </p>
                                    <p className="text-xs font-bold text-white">— El Equipo de HypeLoop</p>
                                </div>
                            </div>
                        </div>

                        <ContactForm />
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default Home;
