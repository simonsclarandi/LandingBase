// src/config/siteConfig.js
import FactCheckIcon from '@mui/icons-material/FactCheck';
import ShieldIcon from '@mui/icons-material/Shield';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';
import BiotechIcon from '@mui/icons-material/Biotech';
import GroupsIcon from '@mui/icons-material/Groups';
import LightbulbIcon from '@mui/icons-material/Lightbulb';

export const siteConfig = {
  // 1. IDENTIDAD DE MARCA Y COLORES
  brand: {
    name: "CCD Centro Dental",
    shortName: "CCD",
    highlightName: "Odontológica",
    logo: "/Logo.jpeg",
    // Paleta de colores principal (Hexadecimal)
    colors: {
      primary: "#d4af37",    // El dorado clásico de la marca
      primaryHover: "#b7952e",
      secondary: "#111827",  // El gris oscuro/negro
      background: "#f9fafb", // gray-50
    }
  },

  // 2. DATOS DE CONTACTO Y REDES
  contact: {
    phone: "543513359417",
    phoneDisplay: "+54 351 335 9417",
    email: "odocon01@gmail.com",
    address: "Córdoba Capital, Argentina",
    mapUrl: "https://maps.app.goo.gl/D4szRbJi9mQ93UrV7",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13622.106655292706!2d-64.18551185729932!3d-31.399612588247123!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94329844d688616f%3A0xb59d9e661b755b98!2sConsalvi%20Centro%20Dental!5e0!3m2!1ses-419!2sar!4v1776385795783!5m2!1ses-419!2sar",
    social: {
      instagram: "https://www.instagram.com/odontologia.ccd/",
      facebook: "https://www.facebook.com/odocon/?locale=es_LA",
      linkedin: "#" // Listo para futuros clientes
    }
  },

  // 3. NAVEGACIÓN
  navLinks: [
    { text: 'Inicio', href: '#' },
    { text: 'Filosofía', href: '#filosofia' },
    { text: 'Servicios', href: '#servicios' },
    { text: 'Experiencia', href: '#experiencia' },
    { text: 'Contacto', href: '#turnos' },
  ],

  // 4. SECCIÓN HERO
  hero: {
    backgroundImage: "/Hero-background.webp",
    title: "BASTA DE PERNOS Y CORONAS",
    subtitle: "La odontología evolucionó",
    description: "En CCD trabajamos para conservar, proteger y restaurar dientes mediante biomimética y adhesión moderna.\n\nNo somos un consultorio más.\n\nConservar siempre será prioridad bajo nuestra guardia.",
    bullets: [
      "✔️ Atención en Córdoba",
      "✔️ Tecnología moderna",
      "✔️ Enfoque conservador y estético"
    ],
    ctaText: "Agendar Consulta",
    ctaLink: "/#turnos"
  },

  // 5. SECCIÓN DE PROBLEMA (Alerta / Frases)
  problemSection: {
    title: "Prestá mucha atención",
    subtitle: "Si te dijeron ...",
    quotes: [
      "Hay que hacer un perno y corona.",
      "El diente ya no se puede salvar.",
      "Es lo que se hace siempre."
    ],
    solution: {
      headline: "No siempre es la única opción.",
      highlight: "Muchas veces se desgasta el diente innecesariamente.",
      description: "Hoy existe una alternativa mucho más conservadora que prioriza salvar tu estructura dental antes de reemplazarla.",
      buttonText: "Mirá nuestra explicación",
      videoUrl: "https://www.instagram.com/reel/DU6irYGkUJB/embed"
    }
  },

  // 6. FILOSOFÍA DE LA MARCA
  philosophy: {
    tagline: "Criterio Biomimético",
    title: "Odontología honesta,",
    titleHighlight: "basada en criterio.",
    // Usamos un array para poder generar tantos párrafos como el cliente necesite
    paragraphs: [
      "<strong>CCD nace con una idea clara: hacer lo correcto para cada paciente.</strong> No trabajamos desde la urgencia ni desde soluciones estandarizadas, sino desde el diagnóstico preciso y la planificación consciente.",
      "Con un enfoque biomimético y un equipo multidisciplinario, ofrecemos tratamientos que priorizan la conservación, la función y la durabilidad por sobre lo inmediato.",
      "Creemos en tratamientos necesarios, explicados con claridad, y en construir confianza a través de decisiones bien tomadas. Porque cuando entendés tu tratamiento, elegís mejor."
    ],
    buttonText: "Saber más sobre Biomimética",
    quote: {
      text: "La verdadera odontología no consiste en desgastar y reemplazar sin pensar, sino en diagnosticar con precisión, intervenir con criterio y reconstruir imitando lo que la naturaleza ya resolvió de la mejor manera.",
      highlight: "Conservar con inteligencia."
    },
    modal: {
      tagline: "Profundizando en nuestro enfoque",
      title: "¿Qué es la Odontología Biomimética?",
      description: "La biomimética es la ciencia y el arte de restaurar los dientes imitando a la naturaleza.\n\nEn lugar de usar las técnicas tradicionales que muchas veces requieren desgastar gran parte del diente sano para colocar fundas o pernos invasivos, la biomimética utiliza tecnología de adhesión avanzada.\n\nNos permite tratar caries y fracturas reforzando el diente con materiales que se comportan física y mecánicamente como el tejido natural.\n\nEl resultado: conservamos tu diente original, evitamos tratamientos de conducto innecesarios y logramos sonrisas mucho más fuertes y duraderas.",
      buttonText: "Agendar una evaluación",
      buttonLink: "/#turnos",
      videoUrl: "https://www.instagram.com/reel/DQXi-i-EZQM/embed"
    }
  },

  // 7. POR QUÉ ELEGIRNOS (Diferenciales)
  whyChooseUs: {
    title: "Odontología honesta,",
    titleHighlight: "pensada para vos",
    items: [
      {
        title: 'Diagnóstico real',
        description: 'No improvisamos tratamientos. Analizamos, explicamos y decidimos con vos.',
        icon: FactCheckIcon,
        usePrimaryColor: true // true = color primario (dorado), false = secundario (oscuro)
      },
      {
        title: 'Conservación antes que reemplazo',
        description: 'Siempre que se pueda salvar un diente, lo vamos a hacer.',
        icon: ShieldIcon,
        usePrimaryColor: false
      },
      {
        title: 'Estética natural',
        description: 'Buscamos que tu sonrisa se vea real, no artificial.',
        icon: FaceRetouchingNaturalIcon,
        usePrimaryColor: true
      },
      {
        title: 'Tecnología + criterio',
        description: 'La tecnología sola no sirve sin saber cuándo usarla.',
        icon: BiotechIcon,
        usePrimaryColor: false
      },
      {
        title: 'Equipo integral',
        description: 'Distintas especialidades, un mismo enfoque.',
        icon: GroupsIcon,
        usePrimaryColor: true
      },
      {
        title: 'Claridad total',
        description: 'Entendés qué te pasa y por qué hacemos cada paso.',
        icon: LightbulbIcon,
        usePrimaryColor: false
      }
    ]
  },

  // 8. EQUIPO / STAFF
  staff: {
    title: "Profesionales comprometidos",
    titleHighlight: "con tu salud y bienestar.",
    tagline: "Nuestro Equipo",
    team: [
      {
        name: 'Cristian Consalvi',
        specialty: 'Director Clínico',
        bio: '“Si se puede conservar, ¿por qué destruir? No bajo mi guardia.”',
        image: '/Odontologos/CristianConsalvi.webp',
        isLeader: true // Para que ocupe más espacio en la grilla
      },
      {
        name: 'Micaela Clua',
        specialty: 'Endodoncia',
        bio: '“La experiencia del paciente empieza mucho antes del tratamiento.”',
        image: '/Odontologos/MicaelaClua.webp',
        imagePosition: 'center 25%',
        imageScale: '1',
        isLeader: true
      },
      {
        name: 'Camila Santana',
        specialty: 'Odontopediatría',
        bio: '“La prevención también puede transformar una sonrisa.”',
        image: '/Odontologos/CamilaSantana.webp',
        imagePosition: 'center 0%'
      },
      {
        name: 'Juliana Stempels',
        specialty: 'Cirugía',
        bio: '“Recuperar función y confianza desde un enfoque conservador.”',
        image: '/Odontologos/JulianaStempels.webp'
      },
      {
        name: 'Ana Giunta',
        specialty: 'Microendodoncia',
        bio: '“Salvar estructura natural siempre será prioridad.”',
        image: '/Odontologos/AnaGiunta.webp',
        imagePosition: 'center',
        imageScale: '1.2'
      }
    ]
  },

  // 9. SERVICIOS / TRATAMIENTOS
  services: {
    title: "Tratamientos pensados para",
    titleHighlight: "conservar, no reemplazar.",
    description: "Cada intervención se define desde el diagnóstico, la biología y el criterio clínico. No trabajamos por rutina, trabajamos por decisión.",
    items: [
      {
        title: 'Cirugía',
        subtitle: 'Intervenir solo cuando es necesario.',
        description: 'Realizamos procedimientos quirúrgicos con planificación precisa y mínima invasión, siempre priorizando la preservación de tejidos.',
        image: '/Cards/Cirugia.jpeg',
        extraInfo: 'Intervenir solo cuando sea realmente necesario. \n\n La cirugía debe ser una indicación precisa, no una costumbre. En CCD valoramos cada caso con criterio biológico, priorizando siempre las alternativas conservadoras cuando son viables.\n\n Cuando el tratamiento quirúrgico es necesario, lo planificamos con exactitud para reducir trauma, mejorar la recuperación y favorecer un resultado funcional y biológicamente estable.\n\nObjetivo: resolver lo necesario con la menor agresión posible.',
        igEmbed: ''
      },
      {
        title: 'Odontopediatría',
        subtitle: 'Cuidar desde el inicio es prevenir a futuro.',
        description: 'Acompañamos el desarrollo dental de los más chicos con un enfoque preventivo, educativo y respetuoso.',
        image: '/Cards/Odontopediatria.jpeg',
        extraInfo: 'Cuidar desde el inicio es prevenir el futuro. \n\nLa odontología infantil no consiste solo en tratar caries: consiste en acompañar el crecimiento, educar hábitos y proteger el desarrollo bucal desde edades tempranas.\n\nNuestra mirada biomimética en niños prioriza prevención, mínima invasión y tratamientos respetuosos con la biología y la experiencia emocional del paciente.\n\nObjetivo: construir salud bucal desde el comienzo, con cuidado y confianza.',
        igEmbed: ''
      },
      {
        title: 'Ortopedia',
        subtitle: 'Guiar el crecimiento, no forzarlo.',
        description: 'Intervenimos en etapas clave del desarrollo para lograr armonía funcional y estructural a largo plazo.',
        image: '/Cards/Ortopedia.jpeg',
        extraInfo: 'Guiar el crecimiento, no forzarlo.\n\nLa ortopedia funcional busca acompañar y orientar el desarrollo, aprovechando el potencial biológico del paciente en crecimiento.\n\nDesde una mirada respetuosa de la biología, priorizamos diagnósticos tempranos e intervenciones que favorezcan función, respiración, desarrollo y armonía facial, evitando tratamientos innecesariamente agresivos.\n\nObjetivo: intervenir a tiempo para guiar mejor el crecimiento.',
        igEmbed: ''
      },
      {
        title: 'Restauraciones',
        subtitle: 'Conservar estructura es preservar el futuro.',
        description: 'Rehabilitamos dientes respetando su biología, reforzando su estructura y evitando tratamientos invasivos innecesarios.',
        image: '/Cards/Restauraciones.jpeg',
        extraInfo: 'Conservar estructura es preservar el futuro\n\nLa odontología biomimética parte de una idea central: cuanto más tejido sano se conserva, mejor pronóstico tiene el diente.\n\nPor eso nuestras restauraciones buscan imitar el comportamiento natural del diente, reforzar lo debilitado y evitar preparaciones invasivas innecesarias. No solo restauramos una cavidad: devolvemos biomecánica, sellado y función.\n\nObjetivo: restaurar respetando la biología y la estructura remanente.',
        igEmbed: ''
      },
      {
        title: 'Estética dental',
        subtitle: 'Resultados naturales, no artificiales.',
        description: 'Mejoramos la estética de tu sonrisa respetando forma, función y armonía facial. Porque lo mejor es que no parezca hecho.',
        image: '/Cards/Estetica.jpeg',
        extraInfo: 'Resultados naturales, no artificiales.\n\nLa verdadera estética no consiste en que todos los dientes se vean iguales, sino en respetar proporciones, textura, luz, función y armonía facial.\n\nNuestra odontología estética se basa en principios biomiméticos: restaurar imitando la naturaleza, conservando tejido sano y evitando sobretratamientos que sacrifiquen estructura por una estética forzada.\n\nObjetivo: una sonrisa armónica, saludable y creíble.',
        igEmbed: ''
      },
      {
        title: 'Rehabilitación',
        subtitle: 'Recuperar función con criterio.',
        description: 'Abordamos casos complejos devolviendo estabilidad, función y estética, siempre desde un enfoque conservador y planificado.',
        image: '/Cards/Rehabilitacion.jpeg',
        extraInfo: 'Recuperar función con criterio.\n\nRehabilitar no es solo “arreglar dientes”, sino devolver equilibrio al sistema oral. En CCD estudiamos la causa del desgaste, la pérdida de estructura o la alteración funcional antes de indicar cualquier tratamiento.\n\nLa visión biomimética nos permite planificar restauraciones que respeten la biomecánica del diente, preserven remanente sano y distribuyan mejor las cargas.\n\nObjetivo: reconstruir función, estética y estabilidad a largo plazo.',
        igEmbed: ''
      },
      {
        title: 'Implantes',
        subtitle: 'Cuando reemplazar es realmente necesario.',
        description: 'Indicamos implantes solo cuando no hay otra alternativa viable, priorizando siempre la conservación de lo natural.',
        image: '/Cards/Implante.jpeg',
        extraInfo: 'Reemplazar solo cuando realmente es necesario.\n\nUn implante no debe ser la primera respuesta automática. En CCD priorizamos conservar dientes siempre que exista una posibilidad real, predecible y biológicamente favorable.\n\nCuando la pieza no puede mantenerse, indicamos implantes con diagnóstico preciso y planificación cuidadosa, buscando restituir función y estética de manera armónica con el resto del sistema oral.\n\nObjetivo: reemplazar con criterio, no extraer por rutina.',
        igEmbed: ''
      },
      {
        title: 'Endodoncia',
        subtitle: 'Eliminar el dolor, preservar el diente.',
        description: 'Tratamientos precisos que buscan mantener el diente en boca, evitando extracciones innecesarias.',
        image: '/Cards/Endoncia.jpeg',
        extraInfo: 'Eliminar dolor y conservar posibilidades.\n\nLa endodoncia es una herramienta valiosa cuando el diente la necesita, pero nunca debe indicarse por inercia. Desde una mirada biomimética, evaluamos cada caso con el objetivo de preservar la mayor cantidad posible de estructura sana.\n\nCuando el tratamiento de conducto es necesario, buscamos que el diente mantenga su integridad biomecánica y pueda ser restaurado de forma funcional y durable.\n\nObjetivo: resolver la patología preservando el futuro restaurador del diente.',
        igEmbed: ''
      },
      {
        title: 'Blanqueamiento',
        subtitle: 'Estética cuidando la salud.',
        description: 'Mejoramos el color de tu sonrisa con protocolos seguros, respetando la estructura dental.',
        image: '/Cards/Blanqueo.jpeg',
        extraInfo: 'Una estética que respeta el diente.\n\nEn CCD entendemos el blanqueamiento como un tratamiento estético que debe realizarse con criterio, diagnóstico y control profesional. No se trata solo de “blanquear”, sino de mejorar el color dental preservando la estructura y cuidando la sensibilidad.\n\nNuestra visión biomimética prioriza resultados armónicos, naturales y seguros, evitando excesos que comprometan la salud del esmalte o generen una apariencia artificial.\n\nObjetivo: mejorar la sonrisa sin perder naturalidad ni salud.',
        igEmbed: ''
      },
      {
        title: 'Periodoncia',
        subtitle: 'La base de todo tratamiento.',
        description: 'La salud de las encías es fundamental para sostener cualquier resultado a largo plazo.',
        image: '/Cards/Peridoncia.jpeg',
        extraInfo: 'La salud de las encías es la base de todo\n\nNo existe odontología de calidad sin salud periodontal. Las encías y los tejidos de soporte son el fundamento sobre el que se sostienen la estética, la función y la estabilidad de cualquier tratamiento.\n\nDesde una visión biomimética, no tratamos solo dientes: tratamos el sistema completo. Por eso evaluamos inflamación, sangrado, soporte óseo y hábitos que puedan afectar el equilibrio del medio bucal.\n\nObjetivo: recuperar salud, estabilidad y un entorno biológico sano para cualquier rehabilitación.',
        igEmbed: ''
      }
    ]
  },

  // 10. SECCIÓN DE TURNOS (Appointment)
  appointment: {
    tagline: "Da el primer paso",
    title: "Agendá tu consulta hoy",
    description: "Dejanos tus datos y el servicio de tu interés. Te responderemos a la brevedad para coordinar tu turno.",
    formFields: {
      name: "Nombre completo",
      phone: "Teléfono / WhatsApp",
      service: "Servicio de interés",
      message: "Mensaje o consulta breve (Opcional)",
      submitText: "Enviar por WhatsApp"
    },
    mapButtonText: "Abrir en la aplicación de Google Maps"
  },

  // 11. FOOTER
  footer: {
    description: "Odontología basada en criterio biomimético. Arte, ciencia y tecnología al servicio de tu salud bucal.",
    sections: {
      navigationTitle: "Navegación",
      treatmentsTitle: "Tratamientos",
      contactTitle: "Contacto"
    },
    treatments: [
      "Restauraciones Biomiméticas",
      "Rehabilitación Oral",
      "Implantes Dentales",
      "Estética de Alta Gama"
    ],
    copy: `© ${new Date().getFullYear()} CCD Centro Dental - Todos los derechos reservados.`,
    links: [
      { text: "Política de Privacidad", href: "#" },
      { text: "Términos de Uso", href: "#" }
    ]
  },

  // 12. LISTA DE SERVICIOS PARA EL FORMULARIO
  serviceOptions: [
    'Consulta General',
    'Cirugía',
    'Odontopediatría',
    'Ortopedia / Ortodoncia',
    'Estética Dental',
    'Implantes',
    'Endodoncia',
    'Blanqueamiento',
    'Otro'
  ],

  // 13. MENSAJE PREDETERMINADO DE WHATSAPP
  getWhatsAppMessage: (name, phone, service, message) => {
    return encodeURIComponent(
      `Hola ${siteConfig.brand.name}. Me gustaría agendar una consulta.\n\n` +
      `*Mis datos:*\n` +
      `👤 Nombre: ${name}\n` +
      `📱 Teléfono: ${phone}\n` +
      `🦷 Servicio de interés: ${service}\n\n` +
      `*Mensaje:*\n${message}`
    );
  }
};
