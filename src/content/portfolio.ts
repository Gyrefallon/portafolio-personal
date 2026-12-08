export type Language = 'es' | 'en';

export const siteProfile = {
  name: 'Gonzalo Peña Páez',
  initials: 'GP',
  email: 'gonzalopena.work@protonmail.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/gonzalopenapaez/',
    github: 'https://github.com/Gyrefallon'
  },
  location: { es: 'Barcelona, España', en: 'Barcelona, Spain' },
  alternateName: ['Gonzalo Pena Paez', 'Gonzalo Peña Paez'],
  availability: { es: 'Abierto a empleo y a proyectos freelance', en: 'Open to employment and freelance projects' },
  bookingUrl: '',
  avatarPath: ''
};

export interface ProjectCase {
  icon: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  note: string;
  stack: string[];
  href?: string;
  hrefLabel?: string;
}

export const content = {
  es: {
    description: 'Agentes de IA, chatbots para WhatsApp, integraciones con n8n y software a medida en Barcelona. Cuéntame qué necesita tu negocio.',
    skip: 'Saltar al contenido', navLabel: 'Navegación principal', languages: 'Idioma',
    nav: ['Servicios', 'Proyectos', 'Experiencia', 'Contacto'],
    side: 'Gonzalo Peña Páez · Barcelona',
    title: 'Agentes de IA, integraciones y software a medida',
    lead: 'Para equipos de soporte y negocios que responden siempre las mismas consultas o copian datos de una herramienta a otra. Automatizo ese trabajo para que respondan antes y con menos errores.',
    action: 'Hablemos de tu proyecto',
    viewCases: 'Ver casos',
    recruiterLink: '¿Eres reclutador? Ver mi perfil →',
    credibility: ['+3 años en sistemas empresariales', 'Español nativo e inglés C1'],
    seo: {
      title: 'Gonzalo Peña Páez | IA, integraciones y software a medida',
      personDescription: 'Desarrollador backend .NET en Barcelona, con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius (Chile). También realiza proyectos freelance de IA, automatización e integraciones. Español nativo, inglés C1.',
      jobTitle: 'Desarrollador backend .NET',
      serviceName: 'Automatización y desarrollo de software freelance',
      imageAlt: 'Gonzalo Peña Páez: desarrollador backend .NET en Barcelona, automatización e integraciones.'
    },
    profilePage: {
      title: 'Gonzalo Peña Páez | Desarrollador backend .NET en Barcelona',
      description: 'Desarrollador backend .NET en Barcelona. +3 años en Socius (C#, Azure, Oracle PL/SQL). Español nativo, inglés C1. Abierto a empleo.',
      h1: 'Gonzalo Peña Páez, desarrollador backend .NET',
      intro: 'Soy desarrollador backend, con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius, en Chile. Ahora vivo en Barcelona. Español nativo e inglés C1. Busco un puesto como backend .NET.',
      nav: { self: 'Perfil', services: 'Servicios' },
      toolsTitle: 'Herramientas',
      professionalTools: 'Experiencia profesional',
      personalTools: 'Proyectos personales',
      personalToolsNote: 'Tecnologías de proyectos propios, no de experiencia laboral.',
      professional: ['C#', '.NET 6 / .NET Framework', 'VB.NET', 'ASP.NET', 'APIs REST', 'Oracle PL/SQL', 'MySQL', 'Azure Data Factory', 'Databricks', 'Jenkins CI/CD', 'TypeScript', 'Angular 13', 'Git', 'Jira'],
      personal: ['n8n', 'Agentes de IA (LLMs)', 'RAG', 'WhatsApp Business API', 'Webhooks', 'Integraciones API', 'SQL Server', 'Blazor', 'PostgreSQL', 'Kubernetes'],
      cv: 'Descargar CV (PDF)',
      servicesLink: '¿Buscas un proyecto? Ver servicios →'
    },
    aboutTitle: 'Sobre mí',
    about: 'Soy desarrollador backend, con más de tres años en .NET/C#, Azure y Oracle PL/SQL en Socius, en Chile. Ahora vivo en Barcelona. Español nativo e inglés C1. Estoy abierto a un puesto como backend .NET y también a proyectos freelance de automatización e integraciones (n8n, WhatsApp, agentes de IA y software a medida).',
    demo: {
      label: 'Ejemplo de automatización', title: 'Asistente WhatsApp', subtitle: 'Conectado a tu operación', badge: 'n8n + IA',
      customerLabel: 'Cliente · 10:14', question: 'Hola, ¿en qué estado está el pedido #4821?',
      steps: ['n8n · Consulta API de ventas', 'Agente IA · Valida estado'], botLabel: 'Bot · 10:14 (2 s)',
      answer: '¡Hola! Tu pedido #4821 salió hoy y llega mañana antes de las 14:00. ¿Te ayudo con algo más?',
      handoff: 'Si falta un dato o surge una excepción, se deriva a tu equipo con resumen.',
      pause: 'Pausar animación', play: 'Reproducir animación'
    },
    flowLabel: 'Ejemplo de automatización',
    flowTitle: 'Otro flujo habitual: de consulta web a CRM y borrador listo',
    flow: [
      ['Llega una consulta', 'Un cliente escribe desde tu web o por correo pidiendo soporte o cotización.'],
      ['n8n ordena y el agente prepara', 'Registra los datos en tu CRM y redacta una respuesta usando tu documentación interna.'],
      ['Tu equipo recibe el borrador', 'El responsable recibe el aviso con contexto para revisar y responder sin copiar datos a mano.']
    ],
    askService: 'Consultar este servicio',
    midCta: {
      title: '¿Tienes un proceso manual que te quita horas cada semana?',
      text: 'Cuéntame cómo funciona hoy y te propongo el primer paso más simple para automatizarlo.',
      action: 'Cuéntame tu caso'
    },
    processLabel: 'Proceso',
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
    toolsTitle: 'Herramientas',
    educationTitle: 'Formación',
    toolGroups: [
      { title: 'Automatización e IA', items: ['n8n', 'Agentes de IA (LLMs)', 'RAG', 'WhatsApp Business API', 'Webhooks', 'Integraciones API'] },
      { title: 'Backend y Cloud', items: ['C#', '.NET 6 / .NET Framework', 'VB.NET', 'ASP.NET', 'APIs REST', 'Oracle PL/SQL', 'MySQL', 'Azure Data Factory', 'Databricks', 'Jenkins CI/CD', 'TypeScript', 'Angular 13', 'Git', 'Jira'] }
    ],
    education: 'Ingeniería en Informática, INACAP (título obtenido en 2026). Formación previa en aplicaciones web y telecomunicaciones y redes. Español nativo e inglés C1.',
    projectsTitle: 'Trabajo aplicado y arquitectura.',
    projects: [
      { icon: 'lock', label: 'Proyecto de cliente · Confidencial', title: 'Plataforma de fidelización y referidos',
        description: 'Sistema a medida con portal de fidelización, puntos y campañas, conectado a la plataforma de ventas del negocio.',
        highlights: ['Portal de fidelización y referidos.', 'Puntos y campañas para clientes.', 'Integración con una plataforma de ventas.'],
        note: 'Nombre del cliente y detalles comerciales bajo confidencialidad.', stack: ['Software a medida', 'Fidelización', 'Integración de ventas'] },
      { icon: 'workflow', label: 'Arquitectura de referencia · Automatización e IA', title: 'Asistente operativo de WhatsApp con n8n y agente de IA',
        description: 'Conecta mensajería, documentación interna y APIs para automatizar consultas frecuentes sin perder supervisión humana.',
        highlights: ['Recibe consultas por WhatsApp y clasifica la intención con n8n.', 'Consulta fuentes autorizadas y APIs de CRM o pedidos para redactar respuestas.', 'Deriva excepciones a una persona con un resumen del contexto.'],
        note: 'Arquitectura demostrativa adaptable a tu CRM, ERP o sistema de soporte actual.', stack: ['WhatsApp API', 'n8n', 'Agente de IA', 'RAG', 'APIs REST'] }
    ] satisfies ProjectCase[],
    contactTitle: 'Cuéntame qué quieres resolver.',
    contactText: 'Cuéntame cómo lo resuelves hoy y qué te gustaría mejorar. Si lo prefieres, puedes escribirme por correo o por LinkedIn.',
    profile: { photoAlt: 'Gonzalo Peña Páez', booking: 'Llamada de 15 min', bookingNote: 'Revisamos tu caso sin compromiso', copy: 'Copiar', copied: 'Copiado', copyFailed: 'No se pudo copiar. Selecciona el correo para copiarlo manualmente.' },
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
      draft: 'Preparar correo',
      subjectPrefix: 'Contacto desde el portfolio',
      sending: 'Enviando…',
      success: 'Mensaje enviado. Te responderé a la brevedad.',
      failure: 'No se pudo enviar el mensaje.',
      helperMailto: 'Si tu navegador lo permite, al enviar se abrirá tu aplicación de correo con el mensaje preparado. Sin JavaScript, usa la dirección de correo indicada arriba.',
      helperEndpoint: 'El formulario envía el mensaje directamente. También puedes escribirme por correo.',
      verificationRequired: 'Completa la verificación anti-bots antes de enviar.',
      privacy: 'Uso los datos de contacto para responder a tu consulta.',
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
    description: 'AI agents, WhatsApp chatbots, n8n integrations and custom software in Barcelona. Tell me what your business needs.',
    skip: 'Skip to content', navLabel: 'Main navigation', languages: 'Language',
    nav: ['Services', 'Projects', 'Experience', 'Contact'],
    side: 'Gonzalo Peña Páez · Barcelona',
    title: 'AI agents, integrations and custom software',
    lead: 'For support teams and businesses that keep answering the same questions or copying data between tools. I automate that work so your team replies sooner with fewer mistakes.',
    action: 'Let’s talk about your project',
    viewCases: 'See examples',
    recruiterLink: 'Recruiter? See my profile →',
    credibility: ['3+ years in enterprise systems', 'Native Spanish and English C1'],
    seo: {
      title: 'Gonzalo Peña Páez | AI, integrations and custom software',
      personDescription: 'Backend .NET developer in Barcelona, with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius (Chile). Also takes freelance AI, automation and integration projects. Native Spanish, English C1.',
      jobTitle: 'Backend .NET Developer',
      serviceName: 'Freelance software development and automation',
      imageAlt: 'Gonzalo Peña Páez: backend .NET developer in Barcelona, automation and integrations.'
    },
    profilePage: {
      title: 'Gonzalo Peña Páez | Backend .NET Developer in Barcelona',
      description: 'Backend .NET developer in Barcelona. 3+ years at Socius (C#, Azure, Oracle PL/SQL). Native Spanish, English C1. Open to roles.',
      h1: 'Gonzalo Peña Páez, backend .NET developer',
      intro: 'I am a backend developer with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius, in Chile. I now live in Barcelona. Native Spanish and English C1. I am looking for a backend .NET role.',
      nav: { self: 'Profile', services: 'Services' },
      toolsTitle: 'Tools',
      professionalTools: 'Professional experience',
      personalTools: 'Personal projects',
      personalToolsNote: 'Technologies used in personal projects, not professional experience.',
      professional: ['C#', '.NET 6 / .NET Framework', 'VB.NET', 'ASP.NET', 'REST APIs', 'Oracle PL/SQL', 'MySQL', 'Azure Data Factory', 'Databricks', 'Jenkins CI/CD', 'TypeScript', 'Angular 13', 'Git', 'Jira'],
      personal: ['n8n', 'AI agents (LLMs)', 'RAG', 'WhatsApp Business API', 'Webhooks', 'API integrations', 'SQL Server', 'Blazor', 'PostgreSQL', 'Kubernetes'],
      cv: 'Download CV (PDF)',
      servicesLink: 'Looking for a project? See services →'
    },
    aboutTitle: 'About',
    about: 'I am a backend developer with more than three years of .NET/C#, Azure and Oracle PL/SQL at Socius, in Chile. I now live in Barcelona. Native Spanish and English C1. I am open to a backend .NET role and to freelance automation and integration projects (n8n, WhatsApp, AI agents, and custom software).',
    demo: {
      label: 'Example automation', title: 'WhatsApp Assistant', subtitle: 'Connected to your stack', badge: 'n8n + AI',
      customerLabel: 'Customer · 10:14', question: 'Hi, what’s the status of order #4821?',
      steps: ['n8n · Sales API lookup', 'AI agent · Checks status'], botLabel: 'Bot · 10:14 (2 s)',
      answer: 'Hi! Order #4821 shipped today and arrives tomorrow before 2:00 PM. Anything else I can help with?',
      handoff: 'If details are missing or an exception occurs, it hands off to your team with context.',
      pause: 'Pause animation', play: 'Play animation'
    },
    flowLabel: 'Example automation',
    flowTitle: 'Another common flow: from web inquiry to CRM and ready draft',
    flow: [
      ['An inquiry comes in', 'A customer asks for support or a quote through your website or by email.'],
      ['n8n logs it and the agent drafts a reply', 'The workflow records it in your CRM and drafts a reply using your internal documentation.'],
      ['Your team receives the draft', 'The person handling it gets the context they need to review and respond without copying data manually.']
    ],
    askService: 'Ask about this',
    midCta: {
      title: 'Have a manual workflow costing your team hours every week?',
      text: 'Tell me how it works today and I’ll propose the simplest first step to automate it.',
      action: 'Tell me your case'
    },
    processLabel: 'Process',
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
    toolsTitle: 'Tools',
    educationTitle: 'Education',
    toolGroups: [
      { title: 'Automation & AI', items: ['n8n', 'AI agents (LLMs)', 'RAG', 'WhatsApp Business API', 'Webhooks', 'API integrations'] },
      { title: 'Backend & Cloud', items: ['C#', '.NET 6 / .NET Framework', 'VB.NET', 'ASP.NET', 'REST APIs', 'Oracle PL/SQL', 'MySQL', 'Azure Data Factory', 'Databricks', 'Jenkins CI/CD', 'TypeScript', 'Angular 13', 'Git', 'Jira'] }
    ],
    education: 'Informatics Engineering, INACAP (degree awarded in 2026). Previous training in web applications and telecommunications and networks. Native Spanish and C1 English.',
    projectsTitle: 'Applied work and architecture.',
    projects: [
      { icon: 'lock', label: 'Client project · Confidential', title: 'Loyalty and referral platform',
        description: 'A custom loyalty and referral portal with points and campaigns, connected to the business’s sales platform.',
        highlights: ['Loyalty and referral portal.', 'Points and campaigns for customers.', 'Integration with a sales platform.'],
        note: 'The client’s identity and commercial details remain confidential.', stack: ['Custom software', 'Loyalty', 'Sales integration'] },
      { icon: 'workflow', label: 'Reference architecture · Automation & AI', title: 'WhatsApp operations assistant with n8n and an AI agent',
        description: 'Connects messaging, internal documentation, and business APIs to automate common inquiries while keeping people in control.',
        highlights: ['Receive WhatsApp inquiries and classify their intent with n8n.', 'Use authorized sources and order or CRM APIs to draft replies.', 'Hand exceptions over to a person with a summary of the context.'],
        note: 'An example architecture adaptable to your CRM, ERP, or support system.', stack: ['WhatsApp API', 'n8n', 'AI agent', 'RAG', 'REST APIs'] }
    ] satisfies ProjectCase[],
    contactTitle: 'Tell me what you want to solve.',
    contactText: 'Tell me how you handle it today and what you want to improve. If you prefer, reach out by email or on LinkedIn.',
    profile: { photoAlt: 'Gonzalo Peña Páez', booking: '15-min intro call', bookingNote: 'Quick walkthrough of your process', copy: 'Copy', copied: 'Copied', copyFailed: 'Could not copy. Select the address to copy it manually.' },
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
      draft: 'Draft email',
      subjectPrefix: 'Portfolio inquiry',
      sending: 'Sending…',
      success: 'Message sent. I will reply as soon as I can.',
      failure: 'The message could not be sent.',
      helperMailto: 'If your browser allows it, sending opens your email app with the message ready. Without JavaScript, use the direct email above.',
      helperEndpoint: 'The form sends the message directly. You can also email me.',
      verificationRequired: 'Complete the anti-bot verification before sending.',
      privacy: 'I use your contact details to respond to your inquiry.',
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
