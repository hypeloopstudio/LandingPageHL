import React, { useState } from 'react';
import Button from './Button';
import { supabase } from '../lib/supabase';

const ContactForm = ({ serviceInterest = null }) => {
    // Opciones de servicios
    const servicios = ['Automatización', 'Branding', 'Contenido Viral'];

    // Códigos de país (enfocado en Chile, pero extensible)
    const countryCodes = [
        { code: '+56', country: 'Chile', flag: '🇨🇱' },
        { code: '+1', country: 'EE.UU./Canadá', flag: '🇺🇸' },
        { code: '+54', country: 'Argentina', flag: '🇦🇷' },
        { code: '+55', country: 'Brasil', flag: '🇧🇷' },
        { code: '+57', country: 'Colombia', flag: '🇨🇴' },
        { code: '+51', country: 'Perú', flag: '🇵🇪' },
        { code: '+52', country: 'México', flag: '🇲🇽' },
        { code: '+34', country: 'España', flag: '🇪🇸' },
    ];

    const [formData, setFormData] = useState({
        nombre_empresa: '',
        countryCode: '+56', // Chile por defecto
        whatsapp: '',
        servicio_interes: serviceInterest || 'Automatización',
        mensaje: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCountryCodeChange = (e) => {
        setFormData({ ...formData, countryCode: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        // Validar que Supabase esté configurado
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            const errorMsg = 'Supabase no está configurado. Por favor configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env y reinicia el servidor.';
            console.error(errorMsg);
            setErrorMessage(errorMsg);
            setStatus('error');
            return;
        }

        try {
            // Verificar que supabase esté disponible
            if (!supabase) {
                throw new Error('Supabase no está configurado. Por favor configura las variables de entorno.');
            }

            // Construir el número de WhatsApp completo con código de país
            const whatsappCompleto = `${formData.countryCode}${formData.whatsapp.trim()}`;

            // Preparar los datos para insertar en Supabase
            // No incluimos created_at porque Supabase lo maneja automáticamente con DEFAULT NOW()
            const leadData = {
                nombre_empresa: formData.nombre_empresa.trim(),
                whatsapp: whatsappCompleto,
                servicio_interes: formData.servicio_interes,
                mensaje: formData.mensaje.trim() || null,
                estado: 'nuevo' // Estado por defecto
            };

            console.log('Insertando lead en Supabase:', leadData);
            console.log('URL de Supabase:', import.meta.env.VITE_SUPABASE_URL);
            console.log('Cliente Supabase disponible:', !!supabase);

            // Insertar el lead en la tabla 'leads'
            const { data, error } = await supabase
                .from('leads')
                .insert([leadData])
                .select();

            if (error) {
                console.error('❌ Error completo de Supabase:', {
                    message: error.message,
                    code: error.code,
                    details: error.details,
                    hint: error.hint,
                    error: error
                });
                throw new Error(error.message || 'Error al guardar el lead. Por favor intenta de nuevo.');
            }

            console.log('Lead guardado exitosamente:', data);

            // Limpiar el formulario y mostrar éxito
            setStatus('success');
            setFormData({
                nombre_empresa: '',
                countryCode: '+56',
                whatsapp: '',
                servicio_interes: 'Automatización',
                mensaje: ''
            });
            setErrorMessage('');
        } catch (error) {
            console.error('Error submitting form:', error);
            setErrorMessage(error.message || 'Error desconocido. Por favor verifica la consola del navegador para más detalles.');
            setStatus('error');
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6 text-white text-center">
                Comienza Tu <span className="text-gradient">Transformación</span>
            </h3>

            {status === 'success' ? (
                <div className="text-center py-10 animate-fade-in">
                    <div className="text-5xl mb-4">🚀</div>
                    <h4 className="text-xl font-bold text-white mb-2">¡Mensaje Enviado!</h4>
                    <p className="text-gray-300">Nos pondremos en contacto contigo a la velocidad de la luz.</p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="mt-6 text-accent-cyan hover:underline"
                    >
                        Enviar otro mensaje
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Nombre de la Empresa</label>
                        <input
                            type="text"
                            name="nombre_empresa"
                            required
                            value={formData.nombre_empresa}
                            onChange={handleChange}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-pink focus:outline-none transition-colors"
                            placeholder="Nombre de tu empresa"
                        />
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">WhatsApp</label>
                        <div className="flex gap-2">
                            <select
                                name="countryCode"
                                value={formData.countryCode}
                                onChange={handleCountryCodeChange}
                                className="bg-black/20 border border-white/10 rounded-lg px-3 py-3 text-white focus:border-accent-purple focus:outline-none transition-colors"
                                style={{ minWidth: '100px' }}
                            >
                                {countryCodes.map((country) => (
                                    <option key={country.code} value={country.code} className="bg-black text-white">
                                        {country.flag} {country.code}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="tel"
                                name="whatsapp"
                                required
                                value={formData.whatsapp}
                                onChange={handleChange}
                                className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-purple focus:outline-none transition-colors"
                                placeholder="9 1234 5678"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Servicio Interesado</label>
                        <select
                            name="servicio_interes"
                            value={formData.servicio_interes}
                            onChange={handleChange}
                            required
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-cyan focus:outline-none transition-colors"
                        >
                            {servicios.map((servicio) => (
                                <option key={servicio} value={servicio} className="bg-black text-white">
                                    {servicio}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Mensaje (Opcional)</label>
                        <textarea
                            name="mensaje"
                            value={formData.mensaje}
                            onChange={handleChange}
                            rows="3"
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-accent-cyan focus:outline-none transition-colors"
                            placeholder="Cuéntanos más sobre tu proyecto..."
                        />
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full mt-4 flex justify-center"
                    >
                        {status === 'loading' ? 'Enviando...' : 'Solicitar Auditoría Gratuita'}
                    </Button>

                    {status === 'error' && (
                        <div className="text-red-400 text-sm text-center mt-2 space-y-2">
                            <p className="font-semibold">Hubo un error. Por favor intenta de nuevo.</p>
                            {errorMessage && (
                                <p className="text-xs text-red-300 break-words">
                                    {errorMessage}
                                </p>
                            )}
                            <p className="text-xs text-gray-400">
                                Abre la consola del navegador (F12) para ver más detalles.
                            </p>
                        </div>
                    )}
                </form>
            )}
        </div>
    );
};

export default ContactForm;
