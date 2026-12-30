import config from '~/config.json';

const en = {
  role: 'Software Developer',
  skipToContent: 'Skip to main content',
  nav: {
    projects: 'Projects',
    details: 'About',
    contact: 'Contact',
    menu: 'Menu',
    links: 'Links',
    toggleTheme: 'Invert colors',
  },
  window: {
    collapse: 'Roll up',
    expand: 'Roll down',
  },
  showColor: 'Color',
  home: {
    metaTitle: 'Software Developer + Designer',
    metaDescription: `Portfolio of ${config.name} — a software developer, engineering student and designer.`,
    tagline: 'Software developer, engineering student and designer',
    paint: {
      title: 'Draw on this',
      fileName: 'drawing',
      canvas:
        'Drawing of an old computer overgrown with leaves under a large tree, with the letters MA on its screen',
      tools: 'Tools',
      toolNames: {
        hand: 'Hand: scroll the page',
        plant: 'Leaves',
        pencil: 'Pencil',
        brush: 'Brush',
        spray: 'Spray can',
        fill: 'Fill',
        line: 'Line',
        eraser: 'Eraser',
        rect: 'Rectangle',
        rectFill: 'Filled rectangle',
        oval: 'Oval',
        ovalFill: 'Filled oval',
      },
      sizes: 'Size',
      sizeNames: ['Thin', 'Medium', 'Thick', 'Extra thick'],
      patterns: 'Pattern',
      patternNames: {
        black: 'Black',
        darkGrey: 'Dark gray',
        grey: 'Gray',
        lightGrey: 'Light gray',
        dots: 'Dots',
        white: 'White',
        rows: 'Rows',
        columns: 'Columns',
        diagonal: 'Diagonal lines',
        grid: 'Grid',
        bricks: 'Bricks',
        checks: 'Checks',
        scales: 'Scales',
        waves: 'Waves',
      },
      undo: 'Undo',
      reset: 'Start over',
      save: 'Save picture',
    },
    viewProject: 'View project',
    viewWebsite: 'View website',
    viewCode: 'View code',
    projects: {
      sleepLab: {
        title: 'Sleep and Memory Lab',
        description:
          'Open source software for viewing sleep studies, classifying sleep stages and analysing biosignals. Built in Python by a team working with the lab at ITBA.',
        facts: [
          { label: 'Kind', value: 'Desktop app' },
          { label: 'Made with', value: 'Python, PySide6 and MNE' },
          { label: 'Made by', value: 'A team at ITBA' },
        ],
        alt: 'Sleep analysis software showing brain, eye and muscle signals next to a frequency chart',
      },
      massOs: {
        title: 'MASS OS',
        description:
          'An x86-64 kernel that boots with no operating system underneath. It has its own shell, memory management, processes with priorities, semaphores and pipes. Team project at ITBA.',
        facts: [
          { label: 'Kind', value: 'Operating system kernel' },
          { label: 'Made with', value: 'C and Assembly' },
          { label: 'Made by', value: 'A team at ITBA' },
        ],
        alt: 'MASS OS shell in white text on black, listing its commands',
      },
      chompChamps: {
        title: 'Chomp Champs',
        description:
          'Board game in C where every player is a separate process. Five AIs, or people at the keyboard, compete for the most valuable cells. Team project at ITBA.',
        facts: [
          { label: 'Kind', value: 'Terminal game' },
          { label: 'Made with', value: 'C, shared memory, semaphores and pipes' },
          { label: 'Made by', value: 'A team at ITBA' },
        ],
        alt: 'Chomp Champs match in a terminal, with a board of numbers, the trails of three players and their scores',
      },
      estoiSocks: {
        title: 'EstoiSOCKS',
        description:
          'A SOCKSv5 proxy server in C that can be managed while it runs. It held 5,000 simultaneous tunnels without errors in load tests. Team project at ITBA.',
        facts: [
          { label: 'Kind', value: 'Network server' },
          { label: 'Made with', value: 'C' },
          { label: 'Made by', value: 'A team at ITBA' },
        ],
        alt: 'Terminal session adding a user to the proxy and reading its metrics',
      },
    },
    profile: {
      title: 'Hello, world!',
      tag: 'About me',
      intro:
        'I’m Mateo, a fourth-year Computer Engineering student at ITBA, focused on operating systems, backend development and web design. I’m a bridge between the technical side, teamwork built on soft skills, and self-directed learning.',
      outro:
        'I’m looking for an internship at an organization that will help me learn, explore new technologies and improve my technical skills.',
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
    notFoundTitle: 'Page not found',
    notFoundMessage:
      'There’s nothing saved at this address. The page may have been moved or deleted.',
    methodTitle: 'That didn’t work',
    methodMessage: 'This page can’t do what was asked of it.',
    defaultTitle: 'Something broke',
    defaultMessage: 'This page ran into a problem while loading. Trying again may fix it.',
    code: 'ID',
    retry: 'Try again',
  },
  backToHomepage: 'Back to homepage',
};

const es = {
  role: 'Desarrollo de Software',
  skipToContent: 'Ir al contenido principal',
  nav: {
    projects: 'Proyectos',
    details: 'Sobre mí',
    contact: 'Contacto',
    menu: 'Menú',
    links: 'Enlaces',
    toggleTheme: 'Invertir colores',
  },
  window: {
    collapse: 'Plegar',
    expand: 'Desplegar',
  },
  showColor: 'Color',
  home: {
    metaTitle: 'Desarrollo de Software + Diseño',
    metaDescription: `Portfolio de ${config.name}: desarrollo de software, ingeniería y diseño.`,
    tagline: 'Desarrollo de software, ingeniería y diseño',
    paint: {
      title: 'Para dibujar',
      fileName: 'dibujo',
      canvas:
        'Dibujo de una computadora vieja cubierta de hojas bajo un árbol grande, con las letras MA en la pantalla',
      tools: 'Herramientas',
      toolNames: {
        hand: 'Mano: desplazar la página',
        plant: 'Hojas',
        pencil: 'Lápiz',
        brush: 'Pincel',
        spray: 'Aerosol',
        fill: 'Relleno',
        line: 'Línea',
        eraser: 'Goma',
        rect: 'Rectángulo',
        rectFill: 'Rectángulo relleno',
        oval: 'Óvalo',
        ovalFill: 'Óvalo relleno',
      },
      sizes: 'Tamaño',
      sizeNames: ['Fino', 'Medio', 'Grueso', 'Muy grueso'],
      patterns: 'Trama',
      patternNames: {
        black: 'Negro',
        darkGrey: 'Gris oscuro',
        grey: 'Gris',
        lightGrey: 'Gris claro',
        dots: 'Puntos',
        white: 'Blanco',
        rows: 'Filas',
        columns: 'Columnas',
        diagonal: 'Líneas diagonales',
        grid: 'Cuadrícula',
        bricks: 'Ladrillos',
        checks: 'Cuadros',
        scales: 'Escamas',
        waves: 'Ondas',
      },
      undo: 'Deshacer',
      reset: 'Reiniciar',
      save: 'Guardar',
    },
    viewProject: 'Ver proyecto',
    viewWebsite: 'Ver sitio web',
    viewCode: 'Ver código',
    projects: {
      sleepLab: {
        title: 'Laboratorio de Sueño y Memoria',
        description:
          'Software libre para visualizar estudios del sueño, clasificar sus fases y analizar bioseñales. Hecho en Python por un equipo que trabaja con el laboratorio del ITBA.',
        facts: [
          { label: 'Tipo', value: 'App de escritorio' },
          { label: 'Hecho con', value: 'Python, PySide6 y MNE' },
          { label: 'Hecho por', value: 'Un equipo del ITBA' },
        ],
        alt: 'Software de análisis del sueño con señales cerebrales, oculares y musculares junto a un gráfico de frecuencias',
      },
      massOs: {
        title: 'MASS OS',
        description:
          'Kernel x86-64 que arranca sin ningún sistema operativo debajo. Tiene su propia shell, manejo de memoria, procesos con prioridades, semáforos y pipes. Trabajo en equipo en el ITBA.',
        facts: [
          { label: 'Tipo', value: 'Kernel de sistema operativo' },
          { label: 'Hecho con', value: 'C y Assembly' },
          { label: 'Hecho por', value: 'Un equipo del ITBA' },
        ],
        alt: 'Shell de MASS OS en texto blanco sobre negro, con la lista de sus comandos',
      },
      chompChamps: {
        title: 'Chomp Champs',
        description:
          'Juego de tablero en C donde cada jugador es un proceso independiente. Cinco IAs, o personas con el teclado, compiten por las celdas más valiosas. Trabajo en equipo en el ITBA.',
        facts: [
          { label: 'Tipo', value: 'Juego de terminal' },
          { label: 'Hecho con', value: 'C, memoria compartida, semáforos y pipes' },
          { label: 'Hecho por', value: 'Un equipo del ITBA' },
        ],
        alt: 'Partida de Chomp Champs en una terminal, con un tablero de números, los recorridos de tres jugadores y sus puntajes',
      },
      estoiSocks: {
        title: 'EstoiSOCKS',
        description:
          'Servidor proxy SOCKSv5 en C que se administra mientras está en marcha. Sostuvo 5000 túneles simultáneos sin errores en las pruebas de carga. Trabajo en equipo en el ITBA.',
        facts: [
          { label: 'Tipo', value: 'Servidor de red' },
          { label: 'Hecho con', value: 'C' },
          { label: 'Hecho por', value: 'Un equipo del ITBA' },
        ],
        alt: 'Sesión de terminal que agrega un usuario al proxy y consulta sus métricas',
      },
    },
    profile: {
      title: '¡Hola mundo!',
      tag: 'Sobre mí',
      intro:
        'Soy Mateo, estudiante de 4to año de Ingeniería Informática en ITBA Universidad con enfoque en sistemas operativos, desarrollo backend y diseño web. Tengo un perfil puente entre lo técnico, el trabajo en equipo utilizando habilidades blandas y el aprendizaje autodidacta.',
      outro:
        'Estoy buscando una oportunidad de pasantía en una organización que me ayude a aprender, explorar nuevas tecnologías y mejorar mis habilidades técnicas.',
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
    notFoundTitle: 'Página no encontrada',
    notFoundMessage:
      'No hay nada guardado en esta dirección. Puede que la página se haya movido o eliminado.',
    methodTitle: 'No se pudo completar',
    methodMessage: 'Esta página no puede hacer lo que se le pidió.',
    defaultTitle: 'Algo se rompió',
    defaultMessage:
      'Hubo un problema al cargar esta página. Puede que se resuelva al volver a intentar.',
    code: 'ID',
    retry: 'Volver a intentar',
  },
  backToHomepage: 'Volver al inicio',
};

export const translations = { en, es };
