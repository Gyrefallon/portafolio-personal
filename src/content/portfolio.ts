export type Language = 'es' | 'en';

// Language-neutral tools shown below the work examples.
export const stack = ['.NET', 'C#', 'Oracle PL/SQL', 'Azure', 'Databricks', 'Jenkins', 'REST APIs', 'MySQL', 'TypeScript'];

export const siteProfile = {
  name: 'Gonzalo Peña Páez',
  initials: 'GP',
  email: 'gonzalopena.work@protonmail.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/gonzalopenapaez/',
    github: 'https://github.com/Gyrefallon'
  },
  location: { es: '', en: '' },
  availability: { es: '', en: '' },
  bookingUrl: '',
  avatarPath: ''
};

export const content = {
  es: {
    seo: {
      title: 'Automatización, IA y software freelance',
      jobTitle: 'Desarrollador de software freelance',
      serviceName: 'Automatización y desarrollo de software freelance',
      imageAlt: 'Gonzalo Peña Páez: agentes de IA, WhatsApp, n8n y software a medida.'
    },
    description: 'Desarrollo freelance de agentes de IA, chatbots para WhatsApp, integraciones con n8n y software a medida para empresas y equipos.',
    skip: 'Saltar al contenido', navLabel: 'Navegación principal', languages: 'Idioma',
    nav: ['Servicios', 'Experiencia', 'Proyecto', 'Contacto'],
    side: 'Gonzalo Peña Páez · Desarrollo freelance',
    title: 'Automatiza tareas. Conecta tus sistemas.',
    lead: 'Diseño agentes de IA, chatbots para WhatsApp e integraciones con n8n. Si tu operación necesita un sistema propio, también desarrollo software a medida.',
    action: 'Hablemos de tu proyecto', ctaShort: 'Hablemos', viewProject: 'Ver proyecto', viewServices: 'Ver servicios',
    flowLabel: 'Ejemplo de automatización',
    editorFallback: 'Derivar al equipo',
    flowTitle: 'De una consulta al siguiente paso',
    flow: [
      ['Llega un mensaje por WhatsApp', 'Un cliente quiere saber en qué estado está su pedido.'],
      ['El bot consulta el estado', 'Un flujo en n8n busca el pedido en el sistema de ventas.'],
      ['El cliente recibe una respuesta', 'Si faltan datos o hay una excepción, la consulta pasa a tu equipo.']
    ],
    servicesTitle: '¿Qué necesitas resolver?',
    servicesIntro: 'Podemos empezar por un proceso puntual o combinar varias piezas si el problema lo requiere.',
    services: [
      ['Agentes de IA', 'Asistentes que consultan fuentes autorizadas, preparan respuestas y pasan los casos dudosos a una persona.', 'Preparar borradores para el equipo de soporte usando tu documentación.'],
      ['Chatbots para WhatsApp', 'Bots para responder preguntas, ordenar consultas y derivar a una persona cuando hace falta.', 'Responder por el estado de un pedido o tomar los datos para una reserva.'],
      ['Integraciones con n8n', 'Flujos para conectar tus aplicaciones y dejar de copiar datos de una herramienta a otra.', 'Registrar una consulta en tu CRM y avisar al equipo que la tiene que atender.'],
      ['Software a medida', 'Aplicaciones internas, portales y APIs para procesos que tus herramientas actuales no cubren.', 'Un portal donde tus clientes puedan consultar sus solicitudes.']
    ],
    exampleLabel: 'Por ejemplo',
    processTitle: 'Cómo trabajamos',
    processIntro: 'No necesitas una especificación técnica. Basta con explicar el problema y dar un ejemplo de cómo lo resuelves hoy.',
    process: [
      ['Entendemos el problema', 'Me cuentas cómo funciona el proceso, qué herramientas utilizas y qué quieres mejorar.'],
      ['Acordamos el alcance', 'Te propongo qué resolver primero, qué queda afuera y cómo vamos a validar la entrega.'],
      ['Construyo y te entrego', 'Probamos con ejemplos de tu operación y te explico cómo usar y mantener lo que entrego.']
    ],
    experienceTitle: 'Experiencia aplicada.',
    experienceIntro: 'Más de tres años de experiencia backend en equipos que trabajan con sistemas empresariales.',
    roles: [
      { title: 'Socius / Sonda · AFP Capital', date: 'Abr 2024 — Sep 2026', text: 'Trabajo backend en un equipo de cuatro personas para sistemas empresariales del sector de pensiones. Participación en requerimientos, pruebas y entregas; desarrollo con VB.NET, C# y paquetes y procedimientos Oracle.' },
      { title: 'Socius / Santander Cloud', date: 'Jul 2023 — Mar 2024', text: 'Modernización en Azure con Data Factory y Databricks, desarrollo de APIs REST en .NET 6 y trabajo con Jenkins.' },
      { title: 'Socius / Actiobiz', date: 'May — Jul 2023', text: 'Desarrollo de un sistema de gestión interno con Angular 13, TypeScript, .NET Core, C# y MySQL.' }
    ],
    skillsTitle: 'Herramientas y formación',
    toolsTitle: 'Herramientas',
    educationTitle: 'Formación',
    skills: 'C# · VB.NET · .NET Framework y .NET 6 · ASP.NET · APIs REST · Oracle PL/SQL · MySQL · Azure Data Factory · Databricks · Jenkins CI/CD · Git · Jira · Angular 13 · TypeScript',
    education: 'Ingeniería en Informática, INACAP (título obtenido en 2026). Formación previa en aplicaciones web y telecomunicaciones y redes. Español nativo e inglés C1.',
    projectLabel: 'Proyecto de cliente · Identidad reservada',
    projectTitle: 'Una plataforma de fidelización y referidos.',
    projectIntro: 'Un proyecto real de cliente que reúne un portal, puntos y campañas, conectado con una plataforma de ventas.',
    projectHighlights: ['Portal de fidelización y referidos.', 'Puntos y campañas para clientes.', 'Integración con una plataforma de ventas.'],
    projectDetails: 'El nombre del cliente y el de la plataforma de ventas se mantienen en reserva hasta contar con autorización para divulgarlos. No se incluyen capturas ni resultados cuantificados.',
    contactTitle: 'Cuéntame qué quieres resolver.',
    contactText: 'Cuéntame cómo lo resuelves hoy y qué te gustaría mejorar. Si lo prefieres, puedes escribirme por correo o por LinkedIn.',
    contactEmail: 'gonzalopena.work@protonmail.com',
    form: {
      title: 'Escríbeme',
      nameLabel: 'Nombre',
      nameHint: 'Cómo quieres que te llame.',
      emailLabel: 'Correo',
      emailHint: 'Solo para responderte.',
      messageLabel: 'Mensaje',
      messageHint: 'El problema, las herramientas que utilizas y el resultado que buscas.',
      companyLabel: 'Empresa',
      noScript: 'Sin JavaScript, escríbeme directamente a',
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      success: 'Mensaje enviado. Te responderé a la brevedad.',
      failure: 'No se pudo enviar el mensaje.',
      helperMailto: 'Si tu navegador lo permite, al enviar se abrirá tu aplicación de correo con el mensaje preparado. Sin JavaScript, usa la dirección de correo indicada arriba.',
      helperEndpoint: 'El formulario envía el mensaje directamente. También puedes escribirme por correo.',
      verificationRequired: 'Completa la verificación anti-bots antes de enviar.',
      privacy: 'Uso tus datos solo para responderte. No los almaceno ni los comparto.',
      errors: {
        name_required: 'Escribe tu nombre.',
        name_short: 'El nombre necesita al menos 2 caracteres.',
        name_long: 'El nombre no puede superar los 80 caracteres.',
        email_required: 'Escribe tu correo.',
        email_invalid: 'Revisa el correo: falta el @ o el dominio.',
        message_required: 'Escribe un mensaje.',
        message_short: 'Cuéntame un poco más: al menos 20 caracteres.',
        message_long: 'El mensaje no puede superar los 2000 caracteres.'
      }
    },
    email: 'Enviar un correo', linkedin: 'Conectar en LinkedIn', github: 'Ver GitHub', footer: 'Desarrollo freelance'
  },
  en: {
    seo: {
      title: 'Freelance automation, AI and software',
      jobTitle: 'Freelance software developer',
      serviceName: 'Freelance software development and automation',
      imageAlt: 'Gonzalo Peña Páez: AI agents, WhatsApp, n8n, and custom software.'
    },
    description: 'Freelance development of AI agents, WhatsApp chatbots, n8n integrations and custom software for businesses and teams.',
    skip: 'Skip to content', navLabel: 'Main navigation', languages: 'Language',
    nav: ['Services', 'Experience', 'Project', 'Contact'],
    side: 'Gonzalo Peña Páez · Freelance developer',
    title: 'Automate the busywork. Connect your systems.',
    lead: 'I build AI agents, WhatsApp chatbots and n8n integrations. If your team needs a system of its own, I also build custom software.',
    action: 'Let’s talk about your project', ctaShort: 'Let’s talk', viewProject: 'View project', viewServices: 'Explore services',
    flowLabel: 'Example automation',
    editorFallback: 'Hand off to the team',
    flowTitle: 'From a customer question to the next action',
    flow: [
      ['A WhatsApp message comes in', 'A customer wants to know the status of their order.'],
      ['The chatbot checks the status', 'An n8n workflow looks up the order in the sales system.'],
      ['The customer gets an answer', 'If details are missing or something is off, the question goes to your team.']
    ],
    servicesTitle: 'What do you need to solve?',
    servicesIntro: 'We can start with one process or combine several services if the problem calls for it.',
    services: [
      ['AI agents', 'Assistants that use approved sources, draft answers and hand uncertain cases over to a person.', 'Draft replies for your support team based on your documentation.'],
      ['WhatsApp chatbots', 'Bots that answer questions, sort requests and bring in a person when needed.', 'Share order status or collect the details for a booking.'],
      ['n8n integrations', 'Workflows that connect your apps so your team does not have to copy data between tools.', 'Log an inquiry in your CRM and notify the team responsible for it.'],
      ['Custom software', 'Internal applications, portals and APIs for processes existing tools do not cover.', 'Give customers a portal where they can check their requests.']
    ],
    exampleLabel: 'For example',
    processTitle: 'How we work together',
    processIntro: 'You do not need a technical brief. Start with a concrete problem and an example of how you handle it today.',
    process: [
      ['Understand the problem', 'Tell me how the process works today, what tools you use and what you want to improve.'],
      ['Agree on the scope', 'I propose what to solve first, what is out of scope and how we will test the delivery.'],
      ['Build and hand over', 'We test with examples from your business, and I explain how to use and maintain what I deliver.']
    ],
    experienceTitle: 'Experience in practice.',
    experienceIntro: 'More than three years of backend experience on teams working with enterprise systems.',
    roles: [
      { title: 'Socius / Sonda · AFP Capital', date: 'Apr 2024 — Sep 2026', text: 'Backend work on a four-person team supporting enterprise systems in the pensions sector. Contributed to requirements, testing and releases, developing with VB.NET, C# and Oracle packages and procedures.' },
      { title: 'Socius / Santander Cloud', date: 'Jul 2023 — Mar 2024', text: 'Azure modernization with Data Factory and Databricks, REST API development in .NET 6 and work with Jenkins.' },
      { title: 'Socius / Actiobiz', date: 'May — Jul 2023', text: 'Development of an internal management system using Angular 13, TypeScript, .NET Core, C# and MySQL.' }
    ],
    skillsTitle: 'Tools and education',
    toolsTitle: 'Tools',
    educationTitle: 'Education',
    skills: 'C# · VB.NET · .NET Framework and .NET 6 · ASP.NET · REST APIs · Oracle PL/SQL · MySQL · Azure Data Factory · Databricks · Jenkins CI/CD · Git · Jira · Angular 13 · TypeScript',
    education: 'Informatics Engineering, INACAP (degree awarded in 2026). Previous training in web applications and telecommunications and networks. Native Spanish and C1 English.',
    projectLabel: 'Client project · Identity withheld',
    projectTitle: 'A loyalty and referral platform.',
    projectIntro: 'A real client project bringing together a portal, points and campaigns, connected to a sales platform.',
    projectHighlights: ['Loyalty and referral portal.', 'Points and campaigns for customers.', 'Integration with a sales platform.'],
    projectDetails: 'The client and sales platform names are withheld until disclosure is authorized. No screenshots or quantified results are included.',
    contactTitle: 'Tell me what you want to solve.',
    contactText: 'Tell me how you handle it today and what you want to improve. If you prefer, reach out by email or on LinkedIn.',
    contactEmail: 'gonzalopena.work@protonmail.com',
    form: {
      title: 'Write to me',
      nameLabel: 'Name',
      nameHint: 'How should I address you?',
      emailLabel: 'Email',
      emailHint: 'Only to reply to you.',
      messageLabel: 'Message',
      messageHint: 'The problem, your current tools and the outcome you want.',
      companyLabel: 'Company',
      noScript: 'Without JavaScript, email me directly at',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Message sent. I will reply as soon as I can.',
      failure: 'The message could not be sent.',
      helperMailto: 'If your browser allows it, sending opens your email app with the message ready. Without JavaScript, use the direct email above.',
      helperEndpoint: 'The form sends the message directly. You can also email me.',
      verificationRequired: 'Complete the anti-bot verification before sending.',
      privacy: 'I use your details only to reply. I do not store or share them.',
      errors: {
        name_required: 'Enter your name.',
        name_short: 'Your name needs at least 2 characters.',
        name_long: 'Your name cannot exceed 80 characters.',
        email_required: 'Enter your email address.',
        email_invalid: 'Check the email: it is missing the @ or the domain.',
        message_required: 'Enter a message.',
        message_short: 'Tell me a little more: at least 20 characters.',
        message_long: 'Your message cannot exceed 2000 characters.'
      }
    },
    email: 'Send an email', linkedin: 'Connect on LinkedIn', github: 'View GitHub', footer: 'Freelance development'
  }
} satisfies Record<Language, unknown>;

export type PortfolioContent = (typeof content)[Language];
