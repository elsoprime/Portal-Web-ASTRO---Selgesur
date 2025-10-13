import {
  serviceIcon1,
  electricIcon,
  bgServices,
  bgClients,
  bgAboutHome,
  bgservicesHome,
  photoService,
  logoSaesa,
  logoInnova,
  logoEnergia7,
  bgClientsSaesa,
  bgClientsInnova,
  bgClientEnergia,
  imageService,
  footerBg
} from '@/assets/images'

import {
  Building,
  Shield,
  Gauge,
  UtilityPole,
  CircleGauge,
  ChartColumnDecreasing,
  EyeIcon,
  Group
} from '@lucide/astro'

/**
 * schema for page home content data
 * Traductor: Esquema para los datos de contenido de la página de inicio
 *@description Esquema para los datos de contenido de la página de inicio
 */

export const mainContentData = {
  home: {
    id: 1,
    title: {
      rendered: 'Soluciones Integrales de Operación y Mantenimiento Eléctrico'
    },
    acf: {
      titleHeader:
        'Expertos en operaciones, mantenimiento y prevención en instalaciones de generación eléctrica',
      subtitle:
        'Brindamos servicios especializados de alta calidad para el sector eléctrico'
    },
    featured_images: {
      // Add your featured images data here according to featuredImagesSchema
      thumbnail: {
        height: 400,
        width: 400,
        url: imageService
      }
    },
    content: {
      rendered:
        'En Selgesur, nos especializamos en ofrecer soluciones integrales de gestión y servicios empresariales. Con años de experiencia en el sector, estamos comprometidos a brindar excelencia y calidad en cada proyecto que emprendemos.' // Add your HTML content here
    }
  },
  about: {
    id: 2,
    title: {
      rendered: 'Quiénes Somos'
    },
    acf: {
      subtitle: ['Confiables', 'desde 2009'],
      blocks: [
        {
          title: 'Acerca de Selgesur',
          subtitle: 'Nuestra Historia',
          icon: Building
        },
        {
          title: 'Acerca de nuestra Misión',
          subtitle: 'Compromiso con la seguridad y calidad',
          icon: ChartColumnDecreasing
        },
        {
          title: 'Acerca de nuestra Visión',
          subtitle: 'Ser un referente en el sector eléctrico',
          icon: EyeIcon
        },
        {
          title: 'Acerca de nuestros Valores',
          subtitle: 'Fundamentos que guían nuestro trabajo',
          icon: Group
        }
      ]
    },
    // Add your featured images data here
    featured_images: {
      // Add your featured images data here according to featuredImagesSchema
      thumbnail: {
        height: 2035,
        width: 1816,
        url: bgAboutHome
      }
    },

    content: {
      rendered:
        'Con mas de 10 años experiencia en el sector de la generación eléctrica, Selgesur se ha consolidado como un referente en la industria, ofreciendo el mejor servicio en cuanto a operacion y mantención de centrales eléctricas.' // Add your HTML content here
    }
  },
  services: {
    id: 3,
    title: {
      rendered: 'Nuestros Servicios'
    },
    acf: {
      subtitle:
        'Servicios especializados para el sector eléctrico, con máxima seguridad y eficiencia.',
      servicesList: [
        {
          title: 'Operación de Centrales Eléctricas',
          description:
            'Servicio especializado en operación segura y eficiente de instalaciones Gx, con precisión técnica, continuidad operativa y compromiso absoluto con la seguridad.',
          icon: serviceIcon1,
          imageCard: photoService
        } // ... other services
      ],
      blocks: [
        // You can add more blocks if needed
        //Características o beneficios adicionales
        {
          icon: Shield,
          title: 'Seguridad Garantizada',
          content:
            'Protocolo riguroso y cumplimiento normativo para proteger a nuestro personal e instalaciones.'
        },
        {
          icon: Gauge,
          title: 'Equipo Profesional',
          content:
            'Contamos con un equipo altamente capacitado y con amplia experiencia en el sector eléctrico, garantizando la calidad de nuestros servicios.'
        },
        {
          icon: UtilityPole,
          title: 'Compromiso con la Seguridad',
          content:
            'La seguridad es nuestra prioridad en todas las operaciones que realizamos.'
        }
      ]
    },
    featured_images: {
      thumbnail: {
        height: 2560,
        width: 1440,
        url: bgservicesHome
      }
    },
    content: {
      rendered: '' // Add your HTML content here
    }
  },
  clients: {
    id: 4,
    title: {
      rendered: 'Confían en nuestra experiencia'
    },
    acf: {
      subtitle: 'Nuestros clientes son nuestra prioridad',
      servicesList: [
        {
          title: 'Grupo Saesa',
          description:
            'Más de 10 años junto al Grupo Saesa, apoyando la operación de sistemas aislados en zonas estratégicas de Puerto Montt y el Archipiélago de Chiloé.',
          icon: logoSaesa,
          imageCard: bgClientsSaesa.src
        },
        {
          title: 'Saesa Innova',
          description:
            'Colaboración con Saesa Innova en instalaciones de respaldo para grandes clientes, presentes en diversas ciudades de la Isla Grande de Chiloé.',
          icon: logoInnova,
          imageCard: bgClientsInnova.src
        },
        {
          title: 'Energía 7',
          description:
            'Alianza con Energía 7 SPA, referente en generación y distribución eléctrica. Colaboramos para asegurar un suministro confiable y sostenible en distintas regiones del país.',
          icon: logoEnergia7,
          imageCard: bgClientEnergia.src
        }
      ]
    }
  },
  testimonials: {
    id: 5,
    title: {
      rendered: 'Testimonios de Clientes'
    },
    acf: {
      subtitle: 'Lo que nuestros clientes dicen sobre nosotros',
      testimonialsList: [
        {
          name: 'René Caceres Soto',
          position: 'Encargado de Operaciones',
          company: 'Zonal Norte - Grupo Saesa',
          content:
            'Selgesur ha demostrado ser un socio confiable y profesional en todos nuestros proyectos durantes estos años.',
          avatar: '/avatars/avatar-1.jpg'
        },
        {
          name: 'María Fernanda Pérez',
          position: 'Jefa de Proyectos',
          company: 'Energía 7',
          content:
            'La colaboración con Selgesur ha sido clave para el éxito de nuestros proyectos de energía renovable.',
          avatar: '/avatars/avatar-2.jpg'
        },
        {
          name: 'Luis Miguel González',
          position: 'Director de Operaciones',
          company: 'Saesa Innova',
          content:
            'Selgesur ha superado nuestras expectativas en términos de calidad y compromiso.',
          avatar: '/avatars/avatar-3.jpg'
        },
        {
          name: 'Ana María López',
          position: 'Gerente de Proyectos',
          company: 'Grupo Saesa',
          content:
            'La experiencia y profesionalismo de Selgesur han sido fundamentales en nuestros proyectos más desafiantes.',
          avatar: '/avatars/avatar-4.jpg'
        },
        {
          name: 'Jorge Alberto Ramírez',
          position: 'Encargado de Mantenimiento',
          company: 'Energía 7',
          content:
            'Selgesur es un aliado estratégico en la operación y mantenimiento de nuestras instalaciones.',
          avatar: '/avatars/avatar-5.jpg'
        },
        {
          name: 'Cecilia Torres',
          position: 'Coordinadora de Proyectos',
          company: 'Saesa Innova',
          content:
            'Trabajar con Selgesur ha sido una experiencia positiva gracias a su enfoque en la seguridad y calidad.',
          avatar: '/avatars/avatar-6.jpg'
        }
      ]
    }
  }

  // ... Continue with other sections following the same pattern
}

/**
 * schema for page footer content data
 * Traductor: Esquema para los datos de contenido del pie de página
 *@description Esquema para los datos de contenido del pie de página
 */
export const footerContentData = {
  footer: {
    id: 1,
    title: {
      rendered: 'Selgesur'
    },
    acf: {
      subtitle: 'Soluciones Integrales de Operación y Mantenimiento Eléctrico',
      location: {
        address: 'Paramerica Ruta 5 Sur, Variante Pidpid S/N',
        city: 'Castro',
        region: 'Los Lagos'
      },
      hours: {
        weekdays: 'Lunes a Viernes: 8:30 - 18:00',
        weekend: 'Sábado, Domingos y Festivos: Cerrado'
      },
      contact: {
        phone: '+56 65 2 271435',
        mobile: '+56 9 5829 4882',
        email: 'servicios.generacion@selgesur.cl',
        emergency: '+56 9 5829 4882'
      }
    },
    featured_images: {
      footerBg: footerBg.src
    }
  }
}

/**
 * Schema for Clients content data
 * Traductor: Esquema para los datos de contenido de Clientes
 *@description Esquema para los datos de contenido de Clientes
 */
export const clientsContentData = {
  /**
   * Page Clients content data
   * Traductor: Datos de contenido de la página de Clientes
   * Content: Blocks One Hero Section
   * Fields: id, Title [H1], Subtitle [H2], Featured Image [Image]
   * All fields are required
   */
  subtitle: 'Empresas líderes confían en Selgesur',
  hero: {
    title: 'Empresas líderes confían en Selgesur',
    description:
      'Somos el socio estratégico en operación y mantenimiento eléctrico para el sector energético nacional.',
    meta_description:
      'Conoce las empresas que confían en Selgesur para sus operaciones eléctricas. Socios estratégicos en energía, seguridad y eficiencia.'
  },
  featured_clients: [
    {
      name: 'Grupo Saesa',
      logo_alt: 'Logo Grupo Saesa',
      description:
        'Empresa líder en distribución eléctrica en el sur de Chile. Colaboramos en proyectos de mantenimiento y operación crítica.',
      seo_tag:
        'Cliente: Grupo Saesa - Servicios de operación eléctrica en el sur de Chile'
    },
    {
      name: 'Saesa Innova',
      logo_alt: 'Logo Saesa Innova',
      description:
        'Unidad de innovación del Grupo Saesa. Apoyamos en soluciones técnicas para nuevos modelos energéticos.',
      seo_tag:
        'Cliente: Saesa Innova - Soluciones técnicas para innovación energética'
    },
    {
      name: 'Energía 7',
      logo_alt: 'Logo Energía 7',
      description:
        'Empresa especializada en generación distribuida. Selgesur participa en la operación segura de sus instalaciones.',
      seo_tag: 'Cliente: Energía 7 - Mantenimiento en generación distribuida'
    }
  ],
  client_table: [
    {
      name: 'Grupo Saesa',
      sector: 'Distribución Eléctrica',
      region: 'Los Ríos / Los Lagos',
      service: 'Operación y mantenimiento eléctrico'
    },
    {
      name: 'Saesa Innova',
      sector: 'Innovación Energética',
      region: 'Nacional',
      service: 'Soporte técnico e implementación'
    },
    {
      name: 'Energía 7',
      sector: 'Generación Distribuida',
      region: 'Biobío',
      service: 'Mantenimiento preventivo y operativo'
    }
  ],
  success_cases: [
    {
      client: 'Grupo Saesa',
      challenge: 'Mantenimiento de subestaciones en zonas rurales.',
      solution: 'Implementación de protocolos de seguridad y eficiencia.',
      result: 'Reducción de fallas operativas en un 35%.'
    }
  ],
  testimonials: [
    {
      client: 'Grupo Saesa',
      quote:
        'Selgesur ha sido un aliado confiable en nuestras operaciones críticas. Su compromiso con la seguridad y la eficiencia es ejemplar.',
      author: 'Gerente Técnico, Grupo Saesa'
    }
  ],
  coverage_map: {
    title: 'Presencia en el territorio nacional',
    regions: ['Los Lagos', 'Biobío', 'Los Ríos']
  },
  cta: {
    title: '¿Quieres trabajar con nosotros?',
    description:
      'Contáctanos para conocer cómo podemos apoyar tus operaciones eléctricas con seguridad, eficiencia y compromiso.',
    button_text: 'Contáctanos',
    button_link: '/contacto'
  }
}

/**
 * Schema for Form Data Contact
 * Traductor: Esquema para los datos del formulario de contacto
 *@description Esquema para los datos del formulario de contacto
 * Fields: name, email, subject, message
 * All fields are required
 * email must be a valid email address
 */
export const formContactData = {
  form: {
    id: 1,
    label: 'Nombre Completo',
    labelEmail: 'Correo Electrónico',
    labelSubject: 'Asunto',
    labelMessage: 'Mensaje',
    placeholderName: 'Ingrese su nombre completo',
    placeholderEmail: 'Ingrese su correo electrónico',
    placeholderSubject: 'Ingrese el asunto',
    placeholderMessage: 'Escriba su mensaje aquí...',
    buttonText: 'Enviar Mensaje'
  }
}
