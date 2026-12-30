import config from '~/config.json';

const en = {
  role: 'Software Developer',
  disciplines: ['Engineering Student', 'Designer'],
  skipToContent: 'Skip to main content',
  nav: {
    projects: 'Projects',
    details: 'Details',
    articles: 'Articles',
    contact: 'Contact',
    menu: 'Menu',
    toggleTheme: 'Toggle theme',
  },
  home: {
    metaTitle: 'Software Developer + Designer',
    metaDescription: `Portfolio of ${config.name} — a software developer, engineering student and designer.`,
    scrollToProjects: 'Scroll to projects',
    viewProject: 'View project',
    viewWebsite: 'View website',
    projects: {
      smartSparrow: {
        title: 'Designing the future of education',
        description: 'Designing a platform to help educators build better online courseware',
        alt: 'Smart Sparrow lesson builder',
      },
      gamestack: {
        title: 'Video game progress tracking',
        description:
          'Design and development for a video game tracking app built in React Native',
        alt: 'App login screen',
      },
      slice: {
        title: 'Biomedical image collaboration',
        description:
          'Increasing the amount of collaboration in Slice, an app for biomedical imaging',
        alt: 'Annotating a biomedical image in the Slice app',
      },
    },
    profile: {
      title: 'Hi there',
      tag: 'About me',
      intro:
        'I’m Mateo, a software developer, engineering student and designer. If you’re interested in the tools and software I use check out my ',
      usesLink: 'uses page',
      outro:
        'I’m always down for hearing about new projects, so feel free to drop me a line.',
      button: 'Send me a message',
      imageAlt: `${config.name}’s MA monogram`,
    },
  },
  contact: {
    metaTitle: 'Contact',
    metaDescription:
      'Send me a message if you’re interested in discussing a project or if you just want to say hi',
    title: 'Say hello',
    email: 'Your email',
    message: 'Message',
    submit: 'Send message',
    sending: 'Sending...',
    successTitle: 'Message Sent',
    successMessage: 'I’ll get back to you within a couple days, sit tight',
    errors: {
      email: 'Please enter a valid email address.',
      message: 'Please enter a message.',
      emailLength: max => `Email address must be shorter than ${max} characters.`,
      messageLength: max => `Message must be shorter than ${max} characters.`,
    },
  },
  error: {
    notFoundSummary: 'Error: redacted',
    notFoundMessage:
      'This page could not be found. It either doesn’t exist or was deleted. Or perhaps you don’t exist and this webpage couldn’t find you.',
    methodSummary: 'Error: method denied',
    defaultSummary: 'Error: anomaly',
    flatlined: 'Flatlined',
    emotionalSupport: 'Emotional support',
    animationFrom: 'Animation from',
  },
  backToHomepage: 'Back to homepage',
};

const es = {
  role: 'Desarrollo de Software',
  disciplines: ['Estudiante de Ingeniería', 'Diseño'],
  skipToContent: 'Ir al contenido principal',
  nav: {
    projects: 'Proyectos',
    details: 'Sobre mí',
    articles: 'Artículos',
    contact: 'Contacto',
    menu: 'Menú',
    toggleTheme: 'Cambiar tema',
  },
  home: {
    metaTitle: 'Desarrollo de Software + Diseño',
    metaDescription: `Portfolio de ${config.name}: desarrollo de software, ingeniería y diseño.`,
    scrollToProjects: 'Ir a los proyectos',
    viewProject: 'Ver proyecto',
    viewWebsite: 'Ver sitio web',
    projects: {
      smartSparrow: {
        title: 'Diseñando el futuro de la educación',
        description:
          'Diseño de una plataforma para ayudar a docentes a crear mejores cursos en línea',
        alt: 'Editor de lecciones de Smart Sparrow',
      },
      gamestack: {
        title: 'Seguimiento de progreso en videojuegos',
        description:
          'Diseño y desarrollo de una app de seguimiento de videojuegos hecha con React Native',
        alt: 'Pantalla de inicio de sesión de la app',
      },
      slice: {
        title: 'Colaboración en imágenes biomédicas',
        description:
          'Más y mejor colaboración en Slice, una app para trabajar con imágenes biomédicas',
        alt: 'Anotación de una imagen biomédica en la app Slice',
      },
    },
    profile: {
      title: 'Hola',
      tag: 'Sobre mí',
      intro:
        'Soy Mateo. Me dedico al desarrollo de software y al diseño, y estudio ingeniería. Si te interesan las herramientas y el software que uso, están en mi ',
      usesLink: 'página de herramientas (en inglés)',
      outro:
        'Siempre me interesa conocer nuevos proyectos, así que cualquier mensaje es bienvenido.',
      button: 'Enviar un mensaje',
      imageAlt: `Monograma MA de ${config.name}`,
    },
  },
  contact: {
    metaTitle: 'Contacto',
    metaDescription:
      'Un espacio para escribirme sobre un proyecto o simplemente para saludar',
    title: 'Hablemos',
    email: 'Tu email',
    message: 'Mensaje',
    submit: 'Enviar mensaje',
    sending: 'Enviando...',
    successTitle: 'Mensaje enviado',
    successMessage: 'Voy a responder en un par de días',
    errors: {
      email: 'El email no es válido.',
      message: 'El mensaje no puede estar vacío.',
      emailLength: max => `El email debe tener menos de ${max} caracteres.`,
      messageLength: max => `El mensaje debe tener menos de ${max} caracteres.`,
    },
  },
  error: {
    notFoundSummary: 'Error: censurado',
    notFoundMessage:
      'No se encontró esta página. Puede que no exista o que se haya eliminado. O quizás es al revés, y fue esta página la que no encontró a nadie.',
    methodSummary: 'Error: método denegado',
    defaultSummary: 'Error: anomalía',
    flatlined: 'Sin pulso',
    emotionalSupport: 'Apoyo emocional',
    animationFrom: 'Animación de',
  },
  backToHomepage: 'Volver al inicio',
};

export const translations = { en, es };
