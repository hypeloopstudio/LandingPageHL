import { Video, Globe, QrCode, Zap, Database, Palette } from 'lucide-react';

export const services = [
    {
        id: 'videos',
        title: 'Contenido que Convierte',
        description: 'Transformamos visualizaciones en clientes fieles.',
        icon: <Video size={32} />,
        detail: 'No solo editamos videos, creamos activos de venta que trabajan por ti 24/7. Guiones psicológicos y edición de retención máxima.'
    },
    {
        id: 'landing',
        title: 'Embudos de Alta Conversión',
        description: 'Multiplica tus leads sin aumentar tu presupuesto publicitario.',
        icon: <Globe size={32} />,
        detail: 'Diseñamos funnels científicamente optimizados para guiar a tu cliente desde el "interés" hasta la "compra" sin fricción.'
    },
    {
        id: 'qr',
        title: 'Experiencia Digital en Mesa',
        description: 'Aumenta el ticket promedio y agiliza la rotación.',
        icon: <QrCode size={32} />,
        detail: 'Menús inteligentes que sugieren los platos más rentables y capturan datos de tus clientes para re-marketing.'
    },
    {
        id: 'automatizacion',
        title: 'Automatización de Procesos',
        description: 'Recupera 20+ horas semanales de tu tiempo.',
        icon: <Zap size={32} />,
        detail: 'Conectamos tu ecosistema digital para que las ventas, facturas y seguimientos ocurran mientras duermes.'
    },
    {
        id: 'gestion',
        title: 'Control Operativo Total',
        description: 'Toma decisiones con datos, no con intuición.',
        icon: <Database size={32} />,
        detail: 'Dashboards centralizados que te dicen exactamente qué producto vende más y dónde estás perdiendo dinero.'
    },
    {
        id: 'branding',
        title: 'Identidad de Autoridad',
        description: 'Posiciónate como el líder caro de tu sector.',
        icon: <Palette size={32} />,
        detail: 'Branding estratégico diseñado para justificar precios premium y generar confianza instantánea.'
    }
];

export const packs = [
    {
        id: 'despegue',
        title: 'Pack Visibilidad',
        price: 'Consultar',
        features: ['4 Videos que venden', 'Optimización de Perfil', 'Landing Page de Captura'],
        highlight: false
    },
    {
        id: 'eficiencia',
        title: 'Pack Escalamiento',
        price: 'Consultar',
        features: ['Sistema de Ventas Auto', 'CRM Integrado', 'Campañas de Email'],
        highlight: true
    },
    {
        id: 'premium',
        title: 'Pack Dominio Total',
        price: 'Consultar',
        features: ['Departamento de Marketing', 'Web Corporativa', 'Automatización 360°'],
        highlight: false
    }
];
