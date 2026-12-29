import type { FaqItem, Language } from './portfolio';
import type { ServiceKey } from '../lib/urls';

export interface ServicePageContent {
  key: ServiceKey;
  slug: string;
  breadcrumbLabel: string;
  seo: {
    title: string;
    description: string;
    serviceType: string;
  };
  h1: string;
  lead: string;
  problemTitle: string;
  problemText: string;
  useCasesTitle: string;
  useCasesIntro: string;
  useCases: [title: string, detail: string][];
  deliverablesTitle: string;
  deliverables: string[];
  stackTitle: string;
  stack: string[];
  faqs: FaqItem[];
  ctaTitle: string;
  ctaText: string;
  ctaAction: string;
}

export interface CaseStudyContent {
  breadcrumbLabel: string;
  seo: {
    title: string;
    description: string;
  };
  label: string;
  h1: string;
  lead: string;
  confidentialityNote: string;
  sections: {
    title: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  stackTitle: string;
  stack: string[];
  relatedServicesTitle: string;
  relatedServices: ServiceKey[];
  ctaTitle: string;
  ctaText: string;
  ctaAction: string;
}

export const servicePages: Record<Language, Record<ServiceKey, ServicePageContent>> = {
  es: {
    'ai-agents': {
      key: 'ai-agents',
      slug: 'agentes-ia',
      breadcrumbLabel: 'Agentes de IA',
      seo: {
        title: 'Agentes de IA para empresas y soporte | Gonzalo Peña Páez',
        description: 'Desarrollo freelance de agentes de IA conectados a tu documentación y APIs en Barcelona. Borradores de soporte y derivación humana segura.',
        serviceType: 'Agentes de IA'
      },
      h1: 'Agentes de IA conectados a tu documentación y a tus sistemas',
      lead: 'Para equipos de soporte y operaciones que necesitan responder más rápido sin exponer respuestas inventadas ni perder control humano sobre casos complejos.',
      problemTitle: 'Qué problema resuelve',
      problemText: 'Muchos equipos repiten búsquedas en manuales internos, tickets anteriores o bases de datos antes de redactar cada respuesta. Un agente bien acotado consulta esas fuentes autorizadas, prepara el borrador o responde consultas simples y escala a una persona cuando falta contexto.',
      useCasesTitle: 'Escenarios habituales de aplicación',
      useCasesIntro: 'Ejemplos de flujos acotados que suelen aportar valor desde la primera entrega.',
      useCases: [
        ['Borradores para soporte técnico o comercial', 'Cuando llega un correo o ticket, el agente busca en tu base documental (RAG) y deja un borrador listo para que tu equipo lo revise en segundos.'],
        ['Clasificación y enrutamiento de consultas', 'Detecta la intención del mensaje, extrae campos clave como número de pedido o cliente y asigna el caso al área correspondiente.'],
        ['Consultas sobre datos internos mediante API', 'En lugar de adivinar, el agente consulta endpoints autorizados de tu CRM, ERP o catálogo para responder con datos actualizados.']
      ],
      deliverablesTitle: 'Qué incluye la entrega',
      deliverables: [
        'Definición del alcance, fuentes permitidas y reglas claras de derivación a una persona.',
        'Integración con tu documentación interna y con las APIs o herramientas que utilices hoy.',
        'Pruebas con casos reales y con casos borde donde el agente debe detenerse y escalar.',
        'Documentación práctica para actualizar las fuentes y mantener el flujo desde tu cuenta.'
      ],
      stackTitle: 'Base técnica habitual',
      stack: ['Agentes de IA (LLMs)', 'RAG', 'n8n', 'APIs REST', 'Webhooks', 'C# / .NET'],
      faqs: [
        {
          question: '¿Cómo se evita que el agente responda información incorrecta a clientes?',
          answer: 'Se limita a fuentes autorizadas y datos consultados por API, con validación del contexto antes de responder. En flujos sensibles se entrega como borrador para revisión humana en lugar de envío automático.'
        },
        {
          question: '¿Podemos conectar el agente a nuestros propios documentos o CRM?',
          answer: 'Sí. Puede consultar guías internas, preguntas frecuentes, tablas de referencia y APIs de tu CRM o herramienta de soporte mediante integraciones controladas.'
        },
        {
          question: '¿Hace falta cambiar de herramientas para implementar un agente de IA?',
          answer: 'No. La idea es conectarlo al correo, formulario web, WhatsApp o CRM que ya utilizas hoy sin obligar a tu equipo a aprender otra plataforma.'
        }
      ],
      ctaTitle: '¿Quieres evaluar un agente de IA para tu equipo?',
      ctaText: 'Cuéntame qué tipo de consultas se repiten más cada semana y vemos el primer caso más simple para probar.',
      ctaAction: 'Consultar sobre agentes de IA'
    },
    'whatsapp-chatbots': {
      key: 'whatsapp-chatbots',
      slug: 'chatbots-whatsapp',
      breadcrumbLabel: 'Chatbots para WhatsApp',
      seo: {
        title: 'Chatbots para WhatsApp con IA y n8n | Gonzalo Peña Páez',
        description: 'Desarrollo freelance de chatbots para WhatsApp Business API conectados a tu CRM, pedidos y soporte en Barcelona. Atención rápida con derivación humana.',
        serviceType: 'Chatbots para WhatsApp'
      },
      h1: 'Chatbots para WhatsApp conectados a tu operación',
      lead: 'Responde dudas frecuentes, consulta pedidos o recoge datos de reservas desde WhatsApp Business API, derivando a tu equipo con resumen cuando hace falta una persona.',
      problemTitle: 'Qué problema resuelve',
      problemText: 'Cuando gran parte de tus clientes escribe por WhatsApp, responder manualmente preguntas repetidas sobre horarios, envíos, reservas o requisitos satura al equipo y alarga los tiempos de espera. Automatizar esas consultas libera tiempo para las conversaciones que sí requieren atención personal.',
      useCasesTitle: 'Escenarios habituales en WhatsApp',
      useCasesIntro: 'Casos frecuentes adaptables a tu CRM, plataforma de ventas o sistema de agenda.',
      useCases: [
        ['Consulta de estado de pedidos o solicitudes', 'El cliente indica su número de pedido, n8n consulta tu API de ventas y responde en segundos con el estado actual.'],
        ['Toma de datos para reservas o cotizaciones', 'El asistente recopila nombre, servicio, fecha o requisitos paso a paso y registra el contacto directamente en tu CRM o hoja de trabajo.'],
        ['Triaje y derivación con contexto', 'Si la consulta sale de las reglas definidas o el cliente pide hablar con alguien, el flujo avisa a tu equipo con el resumen de la conversación.']
      ],
      deliverablesTitle: 'Qué incluye la entrega',
      deliverables: [
        'Diseño del flujo conversacional y criterios explícitos para derivar a un agente humano.',
        'Conexión mediante WhatsApp Business API, webhooks y flujos en n8n o backend a medida.',
        'Integración con tu CRM, API de pedidos, catálogo o documentación interna.',
        'Pruebas de extremo a extremo con mensajes reales y traspaso completo bajo tus cuentas.'
      ],
      stackTitle: 'Base técnica habitual',
      stack: ['WhatsApp Business API', 'n8n', 'Agentes de IA (LLMs)', 'Webhooks', 'APIs REST'],
      faqs: [
        {
          question: '¿Funciona con la API oficial de WhatsApp Business?',
          answer: 'Sí. Se trabaja sobre WhatsApp Business API para mantener estabilidad, cumplimiento y una integración limpia mediante webhooks con tus sistemas.'
        },
        {
          question: '¿Qué pasa cuando un cliente hace una pregunta fuera de lo habitual?',
          answer: 'El bot no improvisa ni bloquea al usuario: registra lo que ya se conversó y deriva el caso a una persona de tu equipo con el resumen para continuar sin pedir los datos dos veces.'
        },
        {
          question: '¿Se puede conectar el chatbot con nuestro CRM o sistema de pedidos?',
          answer: 'Sí, siempre que tu CRM, tienda o ERP cuente con API o webhooks. Si requiere una pieza intermedia, se puede construir una API ligera a medida.'
        }
      ],
      ctaTitle: '¿Recibes muchas consultas repetidas por WhatsApp?',
      ctaText: 'Cuéntame qué preguntan tus clientes cada día y qué sistema utilizas para gestionarlo.',
      ctaAction: 'Consultar sobre chatbot WhatsApp'
    },
    'n8n-automation': {
      key: 'n8n-automation',
      slug: 'automatizacion-n8n',
      breadcrumbLabel: 'Integraciones con n8n',
      seo: {
        title: 'Integraciones y automatización con n8n | Gonzalo Peña Páez',
        description: 'Desarrollo freelance de integraciones y flujos en n8n en Barcelona. Conecta CRM, correo, formularios y APIs para eliminar trabajo manual repetitivo.',
        serviceType: 'Integraciones con n8n'
      },
      h1: 'Integraciones y automatización de procesos con n8n',
      lead: 'Conecta tus formularios, correo, CRM, hojas de cálculo y APIs internas para dejar de copiar datos a mano y reducir errores operativos.',
      problemTitle: 'Qué problema resuelve',
      problemText: 'Copiar datos entre el correo, el CRM, las planillas y los avisos internos consume horas cada semana y provoca registros duplicados o consultas sin seguimiento. Con n8n y criterio de ingeniería backend, esos pasos se ejecutan de forma ordenada, trazable y fácil de auditar.',
      useCasesTitle: 'Flujos habituales con n8n',
      useCasesIntro: 'Automatizaciones concretas pensadas para operar bajo tu propio control.',
      useCases: [
        ['De consulta web o correo a CRM y aviso interno', 'Cada nueva solicitud se valida, se registra en tu CRM sin duplicados y notifica al responsable con todo el contexto.'],
        ['Sincronización entre herramientas y APIs', 'Mantiene alineados clientes, pedidos, estados o tareas entre sistemas que no tienen integración nativa entre sí.'],
        ['Flujos con control de errores y reintentos', 'Incluye validaciones de entrada, alertas si una API externa falla y registros claros para detectar cualquier incidente a tiempo.']
      ],
      deliverablesTitle: 'Qué incluye la entrega',
      deliverables: [
        'Mapeo del proceso actual y diseño de flujos modulares, legibles y fáciles de mantener.',
        'Integración con webhooks, APIs REST y credenciales gestionadas en tu propia instancia de n8n.',
        'Manejo de errores, validaciones y pruebas con datos reales antes de pasar a producción.',
        'Sesión de entrega y guía breve para que tu equipo entienda y opere cada flujo.'
      ],
      stackTitle: 'Base técnica habitual',
      stack: ['n8n', 'Webhooks', 'APIs REST', 'Integraciones API', 'Agentes de IA (LLMs)', 'TypeScript'],
      faqs: [
        {
          question: '¿Por qué usar n8n en lugar de depender de plataformas cerradas por tarea?',
          answer: 'n8n te permite alojar los flujos en tu propia infraestructura o en n8n Cloud, combinar nodos visuales con código cuando hace falta y conservar el control total sobre tus datos e integraciones.'
        },
        {
          question: '¿Qué ocurre si una de las aplicaciones conectadas cambia o deja de responder?',
          answer: 'Los flujos se diseñan con validaciones y rutas de error para avisar de inmediato a tu equipo en lugar de perder datos en silencio.'
        },
        {
          question: '¿Puedo empezar automatizando un solo proceso?',
          answer: 'Sí. Empezar por el flujo que más tiempo manual consume permite validar resultados rápido antes de conectar más herramientas.'
        }
      ],
      ctaTitle: '¿Qué datos sigues copiando a mano cada semana?',
      ctaText: 'Indícame qué aplicaciones utilizas hoy y qué pasos repites; te propongo el primer flujo a automatizar.',
      ctaAction: 'Consultar sobre integraciones n8n'
    },
    'custom-software': {
      key: 'custom-software',
      slug: 'software-a-medida',
      breadcrumbLabel: 'Software a medida',
      seo: {
        title: 'Desarrollo de software a medida y APIs | Gonzalo Peña Páez',
        description: 'Desarrollo freelance de software a medida, portales internos y APIs REST en .NET y backend en Barcelona. Soluciones claras para procesos de negocio.',
        serviceType: 'Software a medida'
      },
      h1: 'Desarrollo de software a medida, portales internos y APIs',
      lead: 'Cuando las hojas de cálculo o las herramientas genéricas ya no acompañan tu proceso, diseño aplicaciones internas, portales de clientes y APIs pensadas para mantenerse en el tiempo.',
      problemTitle: 'Qué problema resuelve',
      problemText: 'Hay procesos centrales del negocio que no encajan en software estándar sin forzar parches manuales. Con más de tres años de experiencia en sistemas empresariales backend (.NET/C#, APIs REST, bases de datos y cloud), construyo piezas acotadas, estables e integradas con lo que ya utilizas.',
      useCasesTitle: 'Qué tipo de piezas construyo',
      useCasesIntro: 'Soluciones prácticas donde un desarrollo a medida aporta orden y control.',
      useCases: [
        ['Portales de clientes y seguimiento', 'Espacios donde tus clientes pueden consultar sus solicitudes, puntos, campañas o estado de trámites sin llamar ni escribir por correo.'],
        ['Herramientas internas de gestión', 'Aplicaciones a medida para consolidar aprobaciones, catálogos o flujos operativos que hoy viven repartidos en varias planillas.'],
        ['APIs e integraciones de backend', 'Servicios REST y conectores en .NET/C# o TypeScript para unir sistemas heredados con plataformas de ventas, automatizaciones o portales web.']
      ],
      deliverablesTitle: 'Qué incluye la entrega',
      deliverables: [
        'Definición clara del alcance inicial para entregar valor pronto sin sobrediseñar.',
        'Desarrollo backend y web con código limpio, pruebas y separación clara de responsabilidades.',
        'Integración con tu base de datos, plataforma de ventas o flujos de automatización existentes.',
        'Entrega del repositorio, documentación técnica esencial y acompañamiento en la puesta en marcha.'
      ],
      stackTitle: 'Base técnica habitual',
      stack: ['C#', '.NET 6 / .NET Framework', 'APIs REST', 'TypeScript', 'Angular 13', 'Oracle PL/SQL', 'MySQL', 'Azure'],
      faqs: [
        {
          question: '¿Cuándo conviene software a medida en lugar de una automatización con n8n?',
          answer: 'Si el problema consiste en mover información entre herramientas existentes, n8n suele ser más rápido. Cuando necesitas una interfaz propia para clientes o equipo, reglas de negocio específicas o una API dedicada, conviene software a medida.'
        },
        {
          question: '¿Puedes integrar el desarrollo nuevo con sistemas que ya tenemos funcionando?',
          answer: 'Sí. Parte importante de mi experiencia en entornos empresariales consiste precisamente en integrar nuevas APIs o portales con plataformas y bases de datos ya operativas.'
        },
        {
          question: '¿Cómo acordamos el alcance para evitar proyectos interminables?',
          answer: 'Dividimos el problema en una primera entrega concreta y verificable con casos reales de tu negocio, dejando explícito qué entra y qué se evalúa para una segunda fase.'
        }
      ],
      ctaTitle: '¿Necesitas un portal, herramienta interna o API a medida?',
      ctaText: 'Cuéntame qué proceso quieres ordenar y qué sistemas ya existen en tu empresa.',
      ctaAction: 'Consultar sobre software a medida'
    }
  },
  en: {
    'ai-agents': {
      key: 'ai-agents',
      slug: 'ai-agents',
      breadcrumbLabel: 'AI agents',
      seo: {
        title: 'AI Agents for Support and Operations | Gonzalo Peña Páez',
        description: 'Freelance AI agent development connected to your documentation and APIs in Barcelona. Draft support replies and safe human handoff.',
        serviceType: 'AI agents'
      },
      h1: 'AI agents connected to your documentation and systems',
      lead: 'For support and operations teams that need faster replies without made-up answers or losing human control over complex cases.',
      problemTitle: 'What problem it solves',
      problemText: 'Teams spend hours checking internal guides, past requests, or business tools before answering recurring questions. A scoped AI agent reads approved sources, drafts or resolves routine inquiries, and escalates exceptions to a person with a clear summary.',
      useCasesTitle: 'Common operational use cases',
      useCasesIntro: 'Focused workflows designed to stay predictable and auditable from the first release.',
      useCases: [
        ['Support and pre-sales reply drafts', 'When an email or ticket arrives, the agent searches your approved documentation (RAG) and prepares a ready-to-review draft for your team.'],
        ['Inquiry classification and routing', 'Identifies request intent, extracts key fields such as order or account references, and routes the case to the right owner.'],
        ['Live lookups against business APIs', 'Instead of guessing, the agent queries authorized CRM, order, or catalog endpoints to ground every response in current data.']
      ],
      deliverablesTitle: 'What is delivered',
      deliverables: [
        'Clear scope definition, approved knowledge sources, and explicit rules for handing off to a person.',
        'Integration with your internal documentation and the APIs or tools your team already uses.',
        'Testing with real examples and edge cases where the agent must pause and escalate.',
        'Practical handover documentation so your team can update sources and operate the workflow under your own accounts.'
      ],
      stackTitle: 'Typical technical foundation',
      stack: ['AI agents (LLMs)', 'RAG', 'n8n', 'REST APIs', 'Webhooks', 'C# / .NET'],
      faqs: [
        {
          question: 'How do you keep an AI agent from inventing answers for customers?',
          answer: 'Responses are grounded in approved documentation and live API lookups with validation rules. For sensitive workflows, the agent prepares drafts for human review instead of replying directly.'
        },
        {
          question: 'Can the agent connect to our existing documents and CRM?',
          answer: 'Yes. It can query internal guides, FAQs, reference tables, and your CRM or support tool APIs through controlled integrations.'
        },
        {
          question: 'Do we have to switch tools to add an AI agent?',
          answer: 'No. The workflow plugs into the email, web form, WhatsApp channel, or CRM you already run so your team keeps its current routine.'
        }
      ],
      ctaTitle: 'Want to scope an AI agent for your team?',
      ctaText: 'Share the recurring questions that slow your operation down and we will define the simplest first workflow to validate.',
      ctaAction: 'Ask about AI agents'
    },
    'whatsapp-chatbots': {
      key: 'whatsapp-chatbots',
      slug: 'whatsapp-chatbots',
      breadcrumbLabel: 'WhatsApp chatbots',
      seo: {
        title: 'WhatsApp Chatbots with AI and n8n | Gonzalo Peña Páez',
        description: 'Freelance WhatsApp Business API chatbots connected to your CRM, orders, and support stack in Barcelona. Fast replies with human handoff.',
        serviceType: 'WhatsApp chatbots'
      },
      h1: 'WhatsApp chatbots connected to your daily operations',
      lead: 'Answer frequent customer questions, look up orders, or collect booking details through WhatsApp Business API, handing exceptions off to your team with context.',
      problemTitle: 'What problem it solves',
      problemText: 'When most customers reach out on WhatsApp, answering repetitive questions about orders, availability, or requirements slows the whole team down. Automating routine exchanges keeps response times short while reserving staff time for conversations that need personal attention.',
      useCasesTitle: 'Common WhatsApp workflows',
      useCasesIntro: 'Practical flows adaptable to your CRM, sales platform, or scheduling system.',
      useCases: [
        ['Order and request status lookups', 'A customer shares their order reference, n8n queries your sales API, and the assistant replies in seconds with accurate status details.'],
        ['Structured intake for bookings or quotes', 'Collects contact details, service preferences, or dates step by step and records them directly in your CRM or tracking sheet.'],
        ['Triage and human handoff with summary', 'Whenever a question falls outside defined rules or the customer asks for a person, your team gets a notification with the full summary.']
      ],
      deliverablesTitle: 'What is delivered',
      deliverables: [
        'Conversation flow design and clear escalation rules for handing over to your team.',
        'Integration via WhatsApp Business API, webhooks, and n8n workflows or a dedicated backend service.',
        'Connection to your CRM, order API, catalog, or internal documentation.',
        'End-to-end validation with realistic messages and full handover under your own accounts.'
      ],
      stackTitle: 'Typical technical foundation',
      stack: ['WhatsApp Business API', 'n8n', 'AI agents (LLMs)', 'Webhooks', 'REST APIs'],
      faqs: [
        {
          question: 'Does this run on the official WhatsApp Business API?',
          answer: 'Yes. Using the official WhatsApp Business API ensures reliable delivery, clean webhooks, and compliant integration with your backend tools.'
        },
        {
          question: 'What happens when a customer asks an unusual question?',
          answer: 'The bot does not guess or trap the customer in loops. It summarizes what was collected and hands the thread off to someone on your team.'
        },
        {
          question: 'Can it connect to our existing CRM or order system?',
          answer: 'Yes, whenever your CRM, store, or ERP exposes an API or webhooks. If an intermediary layer is needed, a focused custom API can bridge the gap.'
        }
      ],
      ctaTitle: 'Handling repetitive customer messages on WhatsApp?',
      ctaText: 'Tell me what customers ask most often and which tools hold that information today.',
      ctaAction: 'Ask about WhatsApp chatbots'
    },
    'n8n-automation': {
      key: 'n8n-automation',
      slug: 'n8n-automation',
      breadcrumbLabel: 'n8n integrations',
      seo: {
        title: 'n8n Integrations and Workflow Automation | Gonzalo Peña Páez',
        description: 'Freelance n8n workflow automation and API integrations in Barcelona. Connect CRM, email, web forms, and internal tools without manual copying.',
        serviceType: 'n8n integrations'
      },
      h1: 'n8n integrations and workflow automation',
      lead: 'Connect your web forms, email, CRM, spreadsheets, and internal APIs so your team stops copying data by hand and avoids missed follow-ups.',
      problemTitle: 'What problem it solves',
      problemText: 'Moving data manually between inboxes, CRMs, spreadsheets, and internal chat wastes hours every week and leads to duplicate entries or dropped requests. With n8n and backend engineering discipline, those handoffs become reliable, traceable, and easy to inspect.',
      useCasesTitle: 'Common n8n workflows',
      useCasesIntro: 'Targeted automations built to run under your own ownership.',
      useCases: [
        ['Web inquiry or email to CRM and team alert', 'Validates incoming requests, logs them in your CRM without duplicates, and notifies the right person with context.'],
        ['Cross-tool data synchronization', 'Keeps customer records, order updates, or operational statuses aligned between platforms that lack a native connector.'],
        ['Resilient flows with error alerts', 'Adds input validation, retry logic, and immediate failure notifications so issues never go unnoticed.']
      ],
      deliverablesTitle: 'What is delivered',
      deliverables: [
        'Process mapping and modular, readable n8n workflows built for long-term maintenance.',
        'Webhook and REST API integrations configured with credentials inside your own n8n instance.',
        'Error handling, input validation, and verification with real operational examples.',
        'Walkthrough session and concise documentation so your team can run and adjust each workflow.'
      ],
      stackTitle: 'Typical technical foundation',
      stack: ['n8n', 'Webhooks', 'REST APIs', 'API integrations', 'AI agents (LLMs)', 'TypeScript'],
      faqs: [
        {
          question: 'Why choose n8n over closed per-task automation tools?',
          answer: 'n8n can run on your own infrastructure or n8n Cloud, lets you combine visual workflows with custom code when needed, and keeps your integrations under your control.'
        },
        {
          question: 'What happens if one connected service fails or changes?',
          answer: 'Workflows include validation and error-notification paths so your team is alerted immediately instead of silently losing records.'
        },
        {
          question: 'Can we start by automating just one process?',
          answer: 'Yes. Automating the single bottleneck that creates the most manual copying is the fastest way to validate value before expanding.'
        }
      ],
      ctaTitle: 'Which data is your team still copying by hand?',
      ctaText: 'Share the tools you use and the steps you repeat each week, and I will suggest the simplest first workflow.',
      ctaAction: 'Ask about n8n integrations'
    },
    'custom-software': {
      key: 'custom-software',
      slug: 'custom-software',
      breadcrumbLabel: 'Custom software',
      seo: {
        title: 'Custom Software, Portals and APIs | Gonzalo Peña Páez',
        description: 'Freelance custom software, internal portals, and .NET REST API development in Barcelona. Reliable solutions tailored to your business processes.',
        serviceType: 'Custom software'
      },
      h1: 'Custom software, internal portals, and backend APIs',
      lead: 'When spreadsheets and off-the-shelf tools stop fitting your operation, I build focused internal apps, customer portals, and APIs designed for reliable day-to-day maintenance.',
      problemTitle: 'What problem it solves',
      problemText: 'Core business workflows often outgrow generic tools and end up patched together manually. Backed by more than three years of enterprise backend experience (.NET/C#, REST APIs, databases, and cloud), I build scoped software that integrates cleanly with the systems you already rely on.',
      useCasesTitle: 'What I build',
      useCasesIntro: 'Practical custom components where dedicated software brings clarity and control.',
      useCases: [
        ['Customer portals and self-service views', 'Dedicated portals where customers check requests, loyalty points, campaigns, or account status without writing support.'],
        ['Internal operations tools', 'Tailored web tools to unify approvals, catalogs, or team workflows currently scattered across spreadsheets.'],
        ['Backend APIs and system connectors', 'REST services in .NET/C# or TypeScript that bridge legacy databases, sales platforms, web portals, and automations.']
      ],
      deliverablesTitle: 'What is delivered',
      deliverables: [
        'A scoped first milestone designed to solve the highest-priority gap without overbuilding.',
        'Clean backend and web implementation with automated verification and clear structure.',
        'Integration with your existing database, sales platform, or automation stack.',
        'Full repository handover, essential technical documentation, and onboarding for launch.'
      ],
      stackTitle: 'Typical technical foundation',
      stack: ['C#', '.NET 6 / .NET Framework', 'REST APIs', 'TypeScript', 'Angular 13', 'Oracle PL/SQL', 'MySQL', 'Azure'],
      faqs: [
        {
          question: 'When should we choose custom software instead of n8n automation?',
          answer: 'If the main task is moving data between existing tools, n8n is usually faster. When you need a dedicated user interface, specific business rules, or a custom API layer, custom software is the better fit.'
        },
        {
          question: 'Can new software integrate with systems we already run?',
          answer: 'Yes. Integrating new APIs and web portals with existing platforms and databases is central to my enterprise backend background.'
        },
        {
          question: 'How is scope kept under control?',
          answer: 'We break the work into a concrete first delivery validated against real scenarios from your business, making clear what is included now and what can wait.'
        }
      ],
      ctaTitle: 'Need a custom portal, internal tool, or backend API?',
      ctaText: 'Tell me about the workflow you need to support and the systems currently in place.',
      ctaAction: 'Ask about custom software'
    }
  }
};

export const servicePageUi: Record<Language, {
  otherServicesTitle: string;
  allServicesLink: string;
  profileLink: string;
  navServices: string;
  navProjects: string;
  navProfile: string;
  navContact: string;
}> = {
  es: {
    otherServicesTitle: 'Otros servicios',
    allServicesLink: 'Ver todos los servicios en la portada',
    profileLink: 'Ver experiencia y perfil técnico',
    navServices: 'Servicios',
    navProjects: 'Proyectos',
    navProfile: 'Perfil',
    navContact: 'Contacto'
  },
  en: {
    otherServicesTitle: 'Other services',
    allServicesLink: 'View all services on the home page',
    profileLink: 'See technical background and profile',
    navServices: 'Services',
    navProjects: 'Projects',
    navProfile: 'Profile',
    navContact: 'Contact'
  }
};

export const loyaltyCaseStudy: Record<Language, CaseStudyContent> = {
  es: {
    breadcrumbLabel: 'Plataforma de fidelización y referidos',
    seo: {
      title: 'Caso de estudio: plataforma de fidelización | Gonzalo Peña Páez',
      description: 'Desarrollo a medida de una plataforma de fidelización, puntos, referidos y campañas integrada con la plataforma de ventas de un negocio.',
    },
    label: 'Proyecto de cliente, confidencial',
    h1: 'Plataforma de fidelización y referidos integrada con ventas',
    lead: 'Sistema a medida con portal para clientes, gestión de puntos, referidos y campañas, conectado directamente a la plataforma de ventas del negocio.',
    confidentialityNote: 'Por acuerdo de confidencialidad no se publican el nombre del cliente, capturas ni métricas comerciales privadas.',
    sections: [
      {
        title: 'El contexto del negocio',
        paragraphs: [
          'El negocio necesitaba operar un programa propio de fidelización y referidos con reglas específicas de puntos y campañas sin depender de soluciones cerradas que limitaran la integración con su canal de ventas.',
          'Además, era clave que los clientes contaran con un portal claro para consultar su actividad y participar en campañas mientras la información se mantenía sincronizada con las ventas.'
        ]
      },
      {
        title: 'Qué se construyó',
        paragraphs: [
          'Se desarrolló una solución a medida dividida en responsabilidades claras entre el portal orientado a clientes, la lógica de puntos y campañas y la capa de integración comercial.'
        ],
        bullets: [
          'Portal de fidelización y referidos para que los clientes consulten y utilicen sus beneficios.',
          'Gestión de puntos y campañas adaptada a las reglas comerciales del negocio.',
          'Integración directa con la plataforma de ventas para registrar movimientos sin carga manual.'
        ]
      },
      {
        title: 'Enfoque técnico y mantenibilidad',
        paragraphs: [
          'El diseño priorizó mantener desacoplada la integración con la plataforma de ventas respecto de las reglas de fidelización, facilitando ajustes de campañas y validaciones sin afectar el flujo comercial principal.',
          'Este mismo enfoque se aplica cuando una empresa necesita un portal de clientes, una herramienta interna o un conector estable entre su operación diaria y sus sistemas de ventas o CRM.'
        ]
      }
    ],
    stackTitle: 'Áreas cubiertas',
    stack: ['Software a medida', 'Portal de clientes', 'Fidelización y referidos', 'Integración con plataforma de ventas', 'APIs REST'],
    relatedServicesTitle: 'Servicios relacionados',
    relatedServices: ['custom-software', 'n8n-automation'],
    ctaTitle: '¿Necesitas un portal a medida o integrarlo con tus ventas?',
    ctaText: 'Cuéntame qué plataforma utilizas hoy y qué flujo quieres ofrecer a tus clientes o a tu equipo.',
    ctaAction: 'Hablemos de tu proyecto'
  },
  en: {
    breadcrumbLabel: 'Loyalty and referral platform',
    seo: {
      title: 'Case study: custom loyalty platform | Gonzalo Peña Páez',
      description: 'Custom loyalty, points, referral, and campaign platform integrated with a business sales platform. Confidential client delivery.',
    },
    label: 'Client project, confidential',
    h1: 'Custom loyalty and referral platform connected to sales',
    lead: 'A custom customer portal with points, referrals, and promotional campaigns integrated directly with the business sales platform.',
    confidentialityNote: 'Under confidentiality, the client name, screenshots, and private commercial metrics are not published.',
    sections: [
      {
        title: 'Business context',
        paragraphs: [
          'The business needed to run its own loyalty and referral program with tailored points and campaign rules instead of working around rigid off-the-shelf tools disconnected from its sales channel.',
          'Customers also needed a straightforward portal to check their activity and participate in campaigns while keeping every balance aligned with actual sales.'
        ]
      },
      {
        title: 'What was built',
        paragraphs: [
          'The delivery combined a customer-facing portal, points and campaign logic, and a dedicated integration layer with the sales platform.'
        ],
        bullets: [
          'Customer loyalty and referral portal to review balances and participate in programs.',
          'Points and campaign management aligned with the business rules.',
          'Direct integration with the sales platform so activity syncs without manual data entry.'
        ]
      },
      {
        title: 'Architecture and maintainability',
        paragraphs: [
          'Keeping the sales platform integration separated from loyalty and campaign rules made it easier to evolve campaigns and test updates without disrupting the core sales flow.',
          'The same architectural approach applies whenever a business needs a custom client portal, an internal operations tool, or a reliable API bridge into existing sales or CRM platforms.'
        ]
      }
    ],
    stackTitle: 'Scope covered',
    stack: ['Custom software', 'Customer portal', 'Loyalty and referrals', 'Sales platform integration', 'REST APIs'],
    relatedServicesTitle: 'Related services',
    relatedServices: ['custom-software', 'n8n-automation'],
    ctaTitle: 'Need a custom portal integrated with your sales stack?',
    ctaText: 'Tell me which sales or CRM platform you run today and what your customers or team need to do.',
    ctaAction: 'Let’s talk about your project'
  }
};
