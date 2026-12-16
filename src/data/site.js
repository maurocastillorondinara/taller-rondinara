// Datos del negocio en un solo lugar: cambiar acá teléfonos, sedes, redes o servicios.

export const WHATSAPP_NUMBER = '5492236218244';

export const whatsappUrl = (
    message = 'Hola! Quiero hacer una consulta por un trabajo de tornería para mi camión.'
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const socials = [
    {
        id: 'instagram',
        label: 'Instagram',
        handle: '@torneriarondinara',
        url: 'https://instagram.com/torneriarondinara/',
    },
    {
        id: 'facebook',
        label: 'Facebook',
        handle: 'RondinaraTorneria',
        url: 'https://facebook.com/RondinaraTorneria',
    },
];

export const locations = [
    {
        id: 'torneria',
        name: 'Tornería Rondinara',
        tag: 'Tornería',
        address: 'Marcelo Fitte 365',
        city: 'Mar del Plata',
        phone: '+5492236218244',
        phoneLabel: '223 621-8244',
        whatsapp: true,
        email: 'natty.rondinara@gmail.com',
        hours: 'Lunes a viernes · 8:00 a 16:00',
    },
    {
        id: 'cardanes',
        name: 'Cardanes Rondinara',
        tag: 'Cardanes',
        address: 'Olazábal 2219',
        city: 'Mar del Plata',
        phone: '+542236327355',
        phoneLabel: '223 632-7355',
        whatsapp: false,
        email: 'fabiorondi@hotmail.com',
        hours: 'Lunes a viernes · 8:00 a 17:00',
    },
];

export const mapsUrl = location =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${location.address}, ${location.city}, Buenos Aires, Argentina`
    )}`;

export const services = [
    {
        id: 'punteras',
        icon: 'axle',
        featured: true,
        badge: 'Nuestra especialidad',
        title: 'Punteras de cañonera sin desarmar',
        description:
            'Reparamos o reemplazamos la puntera gastada con el puente en su lugar. Sin bajar el diferencial ni sacar los semiejes: menos días parado y menos costo.',
        message: 'Hola! Necesito consultar por una puntera de cañonera.',
    },
    {
        id: 'diferenciales',
        icon: 'diff',
        title: 'Diferenciales',
        description:
            'Reparación de diferenciales de camión: diagnóstico, cambio de piezas gastadas y armado con las tolerancias correctas.',
    },
    {
        id: 'cardanes',
        icon: 'cardan',
        title: 'Cardanes',
        description:
            'Reparación, armado y balanceo de cardanes y crucetas para camiones, acoplados y semis.',
    },
    {
        id: 'ejes',
        icon: 'shaft',
        title: 'Ejes y puntas de eje',
        description:
            'Recuperación y torneado de ejes, puntas de eje y mazas con medidas de fábrica.',
    },
    {
        id: 'frenos',
        icon: 'disc',
        title: 'Tambores y discos',
        description:
            'Rectificado de tambores y discos de freno para que el camión vuelva a frenar parejo.',
    },
    {
        id: 'medida',
        icon: 'gear',
        title: 'Piezas a medida',
        description:
            'Fabricamos bujes, pernos, separadores y repuestos que no se consiguen, desde una muestra o un plano.',
    },
    {
        id: 'urgencias',
        icon: 'bolt',
        title: 'Trabajos urgentes',
        description:
            'Sabemos que un camión parado es plata perdida: consultanos y priorizamos tu trabajo.',
    },
];

export const steps = [
    {
        title: 'Escribinos',
        text: 'Mandanos por WhatsApp una foto de la pieza y el modelo del camión.',
    },
    {
        title: 'Presupuesto',
        text: 'Te respondemos con el trabajo a realizar, el costo y el plazo.',
    },
    {
        title: 'Traé la pieza',
        text: 'Acercate a la sede que te quede más cómoda, sin turnos eternos.',
    },
    {
        title: 'De vuelta a la ruta',
        text: 'Retirás el trabajo terminado y controlado, listo para montar.',
    },
];

export const highlights = [
    {
        title: 'Especialistas en camiones',
        text: 'Trabajamos todos los días con piezas de transporte pesado: conocemos las medidas, las cargas y los apuros.',
    },
    {
        title: 'Precisión de tornería',
        text: 'Cada pieza se mide antes y después de trabajarla, para que monte bien a la primera.',
    },
    {
        title: 'Taller familiar',
        text: 'Te atiende la familia Rondinara: trato directo, sin intermediarios y con la palabra cumplida.',
    },
    {
        title: 'Dos sedes en Mar del Plata',
        text: 'Tornería y cardanes en locales propios, para resolver todo el tren de transmisión.',
    },
];
