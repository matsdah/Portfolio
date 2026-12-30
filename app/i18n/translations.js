import config from '~/config.json';

const en = {
  role: 'Software Developer',
  disciplines: ['Engineering Student', 'Designer'],
  skipToContent: 'Skip to main content',
  nav: {
    projects: 'Projects',
    details: 'Details',
    contact: 'Contact',
    menu: 'Menu',
    toggleTheme: 'Toggle theme',
  },
  home: {
    metaTitle: 'Software Developer + Designer',
    metaDescription: `Portfolio of ${config.name} — a software developer, engineering student and designer.`,
    scrollDown: 'Scroll down',
    viewProject: 'View project',
    viewWebsite: 'View website',
    projects: {},
    profile: {
      title: 'Hi there',
      tag: 'About me',
      intro: 'I’m Mateo, a software developer, engineering student and designer.',
      outro:
        'I’m always down for hearing about new projects, so feel free to drop me a line.',
      button: 'Send me a message',
      imageAlt: `Portrait of ${config.name}`,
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
    linkText:
      'LinkedIn is the best place to reach me, whether it’s about a project or just to say hi.',
    linkButton: 'Message me on LinkedIn',
    sending: 'Sending...',
    successTitle: 'Message Sent',
    successMessage: 'I’ll get back to you within a couple days, sit tight',
    errors: {
      email: 'Please enter a valid email address.',
      message: 'Please enter a message.',
      send: 'Your message couldn’t be sent. Please try again later.',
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
    contact: 'Contacto',
    menu: 'Menú',
    toggleTheme: 'Cambiar tema',
  },
  home: {
    metaTitle: 'Desarrollo de Software + Diseño',
    metaDescription: `Portfolio de ${config.name}: desarrollo de software, ingeniería y diseño.`,
    scrollDown: 'Ver más',
    viewProject: 'Ver proyecto',
    viewWebsite: 'Ver sitio web',
    projects: {},
    profile: {
      title: 'Hola',
      tag: 'Sobre mí',
      intro:
        'Soy Mateo. Me dedico al desarrollo de software y al diseño, y estudio ingeniería.',
      outro:
        'Siempre me interesa conocer nuevos proyectos, así que cualquier mensaje es bienvenido.',
      button: 'Enviar un mensaje',
      imageAlt: `Retrato de ${config.name}`,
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
    linkText:
      'LinkedIn es el mejor medio para contactarme, sea por un proyecto o simplemente para saludar.',
    linkButton: 'Contactarme por LinkedIn',
    sending: 'Enviando...',
    successTitle: 'Mensaje enviado',
    successMessage: 'Voy a responder en un par de días',
    errors: {
      email: 'El email no es válido.',
      message: 'El mensaje no puede estar vacío.',
      send: 'No se pudo enviar el mensaje. Se puede volver a intentar más tarde.',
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
