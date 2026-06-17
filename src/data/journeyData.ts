export interface InteractionPoint {
    label: string;
    icon?: string; // Placeholder for icon name
}

export interface PhaseData {
    id: string;
    name: string;
    description: string;
    color: string;
    symptom: string;        // El Síntoma: ¿Qué siente o piensa el cliente?
    channel: string;        // El Canal: ¿Dónde nos va a encontrar?
    promise: string;        // La Promesa: ¿Qué información útil le daremos?
    customerGoals: string[];
    touchpoints: InteractionPoint[];
    keyMetrics: string[];
    contentAssets: string[];
    opportunities: string[];
}

export const journeyPhases: PhaseData[] = [
    {
        id: 'awareness',
        name: 'CONCIENCIA + CAPTACIÓN',
        description: 'Conversión a Comunidad',
        color: 'bg-emerald-50 border-emerald-200',
        symptom: 'Descubro una marca interesante, pero no estoy listo para comprar. Necesito más información y confianza.',
        channel: 'Redes sociales, Google, recomendaciones. Landing Pages con Lead Magnets (tests, guías, plantillas gratuitas).',
        promise: 'Algo de valor inmediato a cambio de mis datos. Inicio de una relación educativa, no invasiva.',
        customerGoals: [
            'Descarga lead magnet (test, guía, plantilla)',
            'Se suscribe al newsletter',
            'Se une a lista de WhatsApp',
            'Recibe contenido de bienvenida'
        ],
        touchpoints: [
            { label: 'Landing Page' },
            { label: 'Formulario' },
            { label: 'Email' },
            { label: 'WhatsApp' },
            { label: 'Redes Sociales' }
        ],
        keyMetrics: [
            'Tasa de conversión de lead magnet',
            'Suscriptores de email',
            'Contactos de WhatsApp',
            'Tasa de apertura de emails',
            'Engagement en secuencia de bienvenida'
        ],
        contentAssets: [
            'Lead Magnet (test visual, guía de salud, plantilla de costos)',
            'Secuencia de bienvenida por email (5-7 días)',
            'Mensajes de WhatsApp educativos',
            'Contenido de valor sin venta agresiva'
        ],
        opportunities: [
            'Implementar imán de prospectos efectivo',
            'Crear comunidad informada vía Email/WhatsApp',
            'Dejar de depender solo de algoritmos de redes sociales',
            'Iniciar Lead Nurturing (cultivo de relación)'
        ]
    },
    {
        id: 'consideration',
        name: 'CONSIDERACIÓN',
        description: 'Educándose sobre servicios/beneficios',
        color: 'bg-sky-50 border-sky-200',
        symptom: 'He identificado varias opciones, pero necesito evaluar cuál se adapta mejor a mis necesidades específicas.',
        channel: 'Sitio web corporativo, emails de seguimiento, llamadas con el equipo de ventas, demostraciones.',
        promise: 'Información detallada sobre características, beneficios, precios y casos de éxito que faciliten la comparación.',
        customerGoals: [
            'Solicita información / Precios',
            'Evaluación de necesidades',
            'Presentación de ventas',
            'Compara competidores'
        ],
        touchpoints: [
            { label: 'Sitio Web' },
            { label: 'Email' },
            { label: 'Llamada' },
            { label: 'Cara a cara' }
        ],
        keyMetrics: [
            'Leads',
            'Etapas de oportunidad',
            'Engagement del sitio web'
        ],
        contentAssets: [
            'Folletos de marketing, llamada de ventas',
            'Evaluación de necesidades',
            'Análisis de necesidades de integración',
            'Calculadora de ROI, FAQs'
        ],
        opportunities: [
            'Email segmentado por comportamiento con matriz competitiva',
            'Medios pagados de bajo embudo',
            'Encuesta de leads descalificados'
        ]
    },
    {
        id: 'convert',
        name: 'CONVERSIÓN',
        description: 'Eliminando fricciones y dando seguridad',
        color: 'bg-orange-50 border-orange-200',
        symptom: 'Estoy listo para comprar/agendar, pero necesito que el proceso sea simple y profesional.',
        channel: 'Email de confirmación automático, WhatsApp para soporte inmediato, página de pago/agenda.',
        promise: 'Confirmación instantánea, instrucciones claras y soporte disponible para cualquier duda.',
        customerGoals: [
            'Realiza la compra o agenda cita',
            'Recibe confirmación inmediata',
            'Obtiene instrucciones de uso/preparación',
            'Tiene acceso a soporte directo'
        ],
        touchpoints: [
            { label: 'Email Automático' },
            { label: 'WhatsApp' },
            { label: 'SMS' },
            { label: 'Página de Pago' }
        ],
        keyMetrics: [
            'Tasa de conversión',
            'Tiempo de respuesta a consultas',
            'Tasa de abandono de carrito',
            'Satisfacción post-compra inmediata'
        ],
        contentAssets: [
            'Email de confirmación y bienvenida',
            'Instrucciones de uso/cuidado del producto',
            'Mensaje de WhatsApp con detalles de cita/compra',
            'Seguimiento para carritos abandonados'
        ],
        opportunities: [
            'Automatización de confirmaciones (profesionalismo)',
            'Recuperación de carritos abandonados vía Email/WhatsApp',
            'Seguimiento de presupuestos no cerrados',
            'Generar confianza con comunicación inmediata'
        ]
    },
    {
        id: 'loyalty',
        name: 'LEALTAD',
        description: 'Fidelización activa y venta cruzada',
        color: 'bg-indigo-50 border-indigo-200',
        symptom: 'Ya compré/usé el servicio. Quiero sentir que la marca se preocupa por mí y que mi inversión sigue valiendo.',
        channel: 'Email de seguimiento (24-48h post-compra), WhatsApp con tips y recordatorios, newsletters semanales.',
        promise: 'Seguimiento personalizado, contenido de valor continuo y ofertas exclusivas para clientes.',
        customerGoals: [
            'Recibe seguimiento de satisfacción',
            'Obtiene tips de uso/cuidado',
            'Recibe recordatorios de mantenimiento',
            'Accede a ofertas exclusivas'
        ],
        touchpoints: [
            { label: 'Email Follow-up' },
            { label: 'WhatsApp' },
            { label: 'Newsletter' },
            { label: 'Portal Cliente' }
        ],
        keyMetrics: [
            'Tasa de respuesta a encuestas',
            'Tasa de recompra',
            'Valor de vida del cliente (LTV)',
            'Engagement con contenido educativo'
        ],
        contentAssets: [
            'Email de satisfacción (24-48h post-compra)',
            'Tips por WhatsApp (cuidado de lentes, recuperación, etc.)',
            'Newsletter semanal con contenido de comunidad',
            'Ofertas de venta cruzada (productos complementarios)'
        ],
        opportunities: [
            'Resolver problemas antes de que sean quejas',
            'Upselling: Ofrecer productos/servicios complementarios',
            'Recordatorios automáticos (chequeo anual, mantenimiento)',
            'Mantener marca presente sin vender constantemente'
        ]
    },
    {
        id: 'advocacy',
        name: 'PROMOCIÓN',
        description: 'Motor de referidos y crecimiento',
        color: 'bg-red-50 border-red-200',
        symptom: 'Estoy muy satisfecho. Si me incentivan correctamente, puedo recomendar a amigos y familiares.',
        channel: 'WhatsApp con mensaje de referido, email con link de compartir, redes sociales.',
        promise: 'Beneficios para mí y para quien refiera. Reconocimiento como cliente VIP o embajador de marca.',
        customerGoals: [
            'Comparte link de referido por WhatsApp',
            'Publica testimonio en redes',
            'Refiere a amigos/familiares',
            'Obtiene descuento o beneficio'
        ],
        touchpoints: [
            { label: 'WhatsApp' },
            { label: 'Email' },
            { label: 'Redes Sociales' },
            { label: 'Programa Referidos' }
        ],
        keyMetrics: [
            'Número de referidos generados',
            'Tasa de conversión de referidos',
            'NPS (Net Promoter Score)',
            'Testimonios y reseñas publicadas'
        ],
        contentAssets: [
            'Mensaje de WhatsApp: "Comparte con un amigo y ambos reciben [beneficio]"',
            'Email con link de referido personalizado',
            'Plantillas para compartir en redes sociales',
            'Programa de embajadores de marca'
        ],
        opportunities: [
            'Activar promotores con incentivos claros',
            'Sistema de referidos por WhatsApp (fácil de compartir)',
            'Mostrar testimonios en web y redes',
            'Crear comunidad de clientes VIP con beneficios exclusivos'
        ]
    }
];
