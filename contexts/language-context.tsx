"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "es" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  es: {
    // Navigation
    "nav.home": "Inicio",
    "nav.tours": "Tours",
    "nav.extremeTours": "Tours Extremos",
    "nav.about": "Nosotros",
    "nav.contact": "Contacto",

    // Header
    "header.changeToSpanish": "Cambiar idioma a Español",
    "header.changeToEnglish": "Cambiar idioma a Inglés",
    "header.spanish": "Español",
    "header.english": "English",

    // Footer
    "footer.brand": "Selva Viva",
    "footer.description":
      "40 años explorando el corazón del Amazonas peruano. Creamos expediciones auténticas, seguras y responsables, conectando a los viajeros con la naturaleza, la cultura y la biodiversidad.",
    "footer.quickLinks": "Enlaces Rápidos",
    "footer.information": "Información",
    "footer.contact": "Contacto",
    "footer.faq": "Preguntas Frecuentes",
    "footer.cancellation": "Políticas de Cancelación",
    "footer.terms": "Términos y Condiciones",
    "footer.privacy": "Política de Privacidad",
    "footer.responsibleTravel": "Viajes Responsables",
    "footer.location": "Iquitos, Loreto – Amazonía Peruana",
    "footer.copyright": "© 2025 Selva Viva Amazon Expeditions. 40 años explorando el Amazonas.",

    // Home page - Hero
    "home.hero.title": "Selva Viva Amazon Expeditions",
    "home.hero.subtitle": "Pasión por la aventura, excelencia en expediciones",
    "home.hero.years": "40 años revelando los secretos del Amazonas",
    "home.hero.cta": "Ver Tours",
    "home.hero.whatsapp": "WhatsApp",

    // Home page - Quiénes somos
    "home.about.title": "Una vida dedicada a la Amazonía",
    "home.about.description":
      "Desde hace más de cuatro décadas, Selva Viva ha explorado los ríos, bosques y comunidades del Amazonas peruano. No somos improvisados: cada expedición está diseñada con respeto por la naturaleza, seguridad total y profundo conocimiento local.",
    "home.about.imageAlt": "Guías amazónicos conduciendo expedición",

    // Home page - Qué nos hace únicos
    "home.unique.security": "Seguridad",
    "home.unique.securityDesc": "Equipos de primera, guías certificados y protocolos de emergencia siempre vigentes.",
    "home.unique.localKnowledge": "Conocimiento Local",
    "home.unique.localKnowledgeDesc": "Operadores directos desde el corazón de Iquitos.",
    "home.unique.nature": "Respeto por la Naturaleza",
    "home.unique.natureDesc": "Expediciones responsables que protegen la biodiversidad.",

    // Home page - Immersive quote
    "home.immersive.quote": "Cada expedición es una historia que se vive, no solo se observa.",

    // Home page - Elige cómo vivir
    "home.choose.title": "Elige cómo vivir la Amazonía",
    "home.choose.subtitle": "Experiencias auténticas diseñadas para conectar con la selva amazónica.",
    "home.choose.culture": "Cultura Viva",
    "home.choose.cultureDesc": "Comunidades nativas y tradiciones ancestrales.",
    "home.choose.wildlife": "Fauna Silvestre",
    "home.choose.wildlifeDesc": "Observación de delfines, monos y aves exóticas.",
    "home.choose.adventure": "Aventura Extrema",
    "home.choose.adventureDesc": "Campamento, trekking y supervivencia amazónica.",

    // Home page - Featured tours
    "home.featured.title": "Explora nuestras expediciones destacadas",
    "home.featured.subtitle": "Experiencias auténticas diseñadas para conectar con la selva amazónica.",
    "home.featured.tourAlt": "Expedición destacada",

    // Home page - Testimonials
    "home.testimonials.title": "Lo que dicen nuestros viajeros",
    "home.testimonials.subtitle": "Experiencias reales de quienes vivieron la Amazonía con Selva Viva.",

    // Testimonials content
    "home.testimonials.1.name": "María González",
    "home.testimonials.1.time": "hace 2 semanas",
    "home.testimonials.1.text":
      "Una experiencia increíble. Los guías conocen cada rincón de la selva y nos hicieron sentir seguros en todo momento.",
    "home.testimonials.2.name": "Carlos Mendoza",
    "home.testimonials.2.time": "hace 1 mes",
    "home.testimonials.2.text":
      "Ver delfines rosados en su hábitat natural fue mágico. Selva Viva hizo realidad un sueño que tenía desde niño.",
    "home.testimonials.3.name": "Ana Rodríguez",
    "home.testimonials.3.time": "hace 3 semanas",
    "home.testimonials.3.text":
      "La conexión con las comunidades nativas fue auténtica y respetuosa. Aprendimos tanto sobre la cultura amazónica.",
    "home.testimonials.4.name": "José Luis Paredes",
    "home.testimonials.4.time": "hace 2 meses",
    "home.testimonials.4.text":
      "Excelente organización y seguridad. Las caminatas nocturnas fueron una aventura que nunca olvidaré.",
    "home.testimonials.5.name": "Patricia Vega",
    "home.testimonials.5.time": "hace 1 semana",
    "home.testimonials.5.text":
      "Mi familia y yo disfrutamos cada momento. Los niños quedaron fascinados con los monos y guacamayos.",
    "home.testimonials.6.name": "Roberto Silva",
    "home.testimonials.6.time": "hace 3 meses",
    "home.testimonials.6.text":
      "Como fotógrafo, encontré escenas espectaculares. Los guías conocían los mejores lugares para capturar la fauna.",
    "home.testimonials.7.name": "Lucía Herrera",
    "home.testimonials.7.time": "hace 2 semanas",
    "home.testimonials.7.text":
      "La comida local fue deliciosa y las explicaciones sobre plantas medicinales nos sorprendieron a todos.",
    "home.testimonials.8.name": "Fernando Campos",
    "home.testimonials.8.time": "hace 1 mes",
    "home.testimonials.8.text":
      "Una expedición bien planificada. El lodge era cómodo y la atención del equipo impecable.",
    "home.testimonials.9.name": "Daniela Torres",
    "home.testimonials.9.time": "hace 4 semanas",
    "home.testimonials.9.text":
      "Living the Amazon this way is transformative. We returned with a new perspective on nature.",
    "home.testimonials.10.name": "Miguel Ángel Ruiz",
    "home.testimonials.10.time": "hace 2 meses",
    "home.testimonials.10.text":
      "The kayak ride on the river was exciting. We felt the immensity and beauty of the Amazon.",
    "home.testimonials.11.name": "Sofía Castillo",
    "home.testimonials.11.time": "hace 1 semana",
    "home.testimonials.11.text":
      "The 40 years of experience show. Every detail was taken care of and we felt very well accompanied.",
    "home.testimonials.12.name": "Alberto Morales",
    "home.testimonials.12.time": "hace 3 semanas",
    "home.testimonials.12.text":
      "Watching the sunset from the river was one of the most beautiful moments of my life. Totally recommended.",
    "home.testimonials.13.name": "Valentina Soto",
    "home.testimonials.13.time": "hace 2 meses",
    "home.testimonials.13.text":
      "The night expedition allowed us to hear and feel the jungle in a unique way. A complete sensory experience.",
    "home.testimonials.14.name": "Javier Medina",
    "home.testimonials.14.time": "hace 1 mes",
    "home.testimonials.14.text":
      "Professionals from start to finish. Safety and respect for the ecosystem are a priority for Selva Viva.",
    "home.testimonials.15.name": "Carolina Ríos",
    "home.testimonials.15.time": "hace 2 semanas",
    "home.testimonials.15.text":
      "An authentic adventure without sacrificing comfort. The perfect balance between wild nature and rest.",

    // Home page - CTA
    "home.cta.title": "Empieza tu aventura en la Amazonía hoy",
    "home.cta.subtitle":
      "Contáctanos para diseñar tu expedición ideal. Seguridad, autenticidad y más de 40 años de experiencia.",
    "home.cta.button": "Contactar por WhatsApp",

    // Tours page
    "tours.hero.title": "Explora nuestros Tours",
    "tours.hero.subtitle": "Experiencias auténticas en el corazón del Amazonas peruano.",
    "tours.filter.all": "Todos",
    "tours.filter.adventure": "Aventura",
    "tours.filter.cultural": "Cultural",
    "tours.filter.wildlife": "Vida Silvestre",
    "tours.viewDetails": "Ver Detalles",
    "tours.bookNow": "Reservar ahora",
    "tours.duration": "Duración",
    "tours.difficulty": "Dificultad",
    "tours.groupSize": "Tamaño del grupo",
    "tours.card.from": "Desde",
    "tours.card.viewDetails": "Ver Detalles",
    "tours.card.whatsapp": "WhatsApp",
    "tours.cta.title": "¿No sabes qué tour elegir?",
    "tours.cta.subtitle": "Escríbenos y te ayudamos a planificar tu aventura ideal en el Amazonas.",
    "tours.cta.button": "Contactar por WhatsApp",
    "tours.badge.adventure": "Aventura",
    "tours.badge.extreme": "Extrema",
    "tours.badge.healing": "Sanación",
    "tours.badge.cultural": "Cultural",
    "tours.badge.premium": "Premium",
    "tours.7.cardTitle": "Turismo Convencional",
    "tours.7.cardDescription":
      "Disfruta de una experiencia auténtica alojado en nuestro Lodge, diseñado para conectar con la magia del río más largo del mundo.",
    "tours.7.name": "Expedición Amazonas: Naturaleza y Cultura Viva",
    "tours.7.description":
      "Descubre la belleza única del Amazonas: biodiversidad, cultura ancestral y paisajes inolvidables en una aventura auténtica",
    "tours.7.duration": "3 Días / 2 Noches",
    "tours.7.location": "Iquitos, Perú",
    "tours.7.whatsappMessage":
      "Hola, estoy interesado en el tour Turismo Convencional. ¿Podrían brindarme más información?",
    "tours.1.cardTitle": "Turismo de Supervivencia y Aventura",
    "tours.1.cardDescription":
      "Este programa está diseñado para quienes buscan una desconexión total y un desafío personal. Combina la comodidad de un albergue selvático con la adrenalina de la supervivencia extrema.",
    "tours.1.name": "Expedición Selva Profunda",
    "tours.1.description":
      "Inmersión total en la selva: supervivencia, técnicas ancestrales y desafíos reales con guías nativos expertos.",
    "tours.1.duration": "5 Días / 4 Noches",
    "tours.1.location": "Iquitos",
    "tours.1.whatsappMessage":
      "Hola, estoy interesado en el Tour Extremo de Supervivencia (5 días / 4 noches) en Iquitos. ¿Podrían brindarme más información, por favor?",
    "tours.6.cardTitle": "Turismo Ceremonia Ayahuasca",
    "tours.6.cardDescription": "Conexión espiritual guiada por chamanes expertos en un entorno seguro y respetuoso.",
    "tours.6.name": "Turismo Sanación – Ceremonia Ayahuasca",
    "tours.6.description":
      "La sanación en este espacio es el sagrado reencuentro entre tu alma y el latido del cosmos.",
    "tours.6.duration": "5 días / 4 noches",
    "tours.6.location": "Iquitos",
    "tours.6.whatsappMessage":
      "Hola, estoy interesado/a en el Turismo Sanación – Ceremonia Ayahuasca, duración 5 días / 4 noches, en Iquitos ¿Podrían brindarme más información?",
    "tours.3.cardTitle": "Turismo Tribu Matsés",
    "tours.3.cardDescription":
      "Convivencia con la Tribu Matsés en el corazón de la Amazonía. Conéctate con los 'Guardianes del Jaguar' en su territorio ancestral.",
    "tours.3.name": "Expedición Extrema: Convivencia con la Tribu Matsés",
    "tours.3.description":
      "Expedición extrema de convivencia con los Matsés, conocidos como los 'Guardianes del Jaguar', en la frontera Perú-Brasil. Vive su cultura ancestral, sus técnicas de supervivencia y rituales sagrados.",
    "tours.3.duration": "10 Días / 9 Noches",
    "tours.3.location": "Iquitos",
    "tours.3.whatsappMessage":
      "Hola, estoy interesado en la Expedición Extrema: Convivencia con la Tribu Matsés, de 10 días / 9 noches en Iquitos, ¿Podrían brindarme más información, por favor?",
    "tours.4.cardTitle": "Turismo Pesca Profesional",
    "tours.4.cardDescription": "Tours diseñado exclusivamente para el pescador profesional y apasionado.",
    "tours.4.name": "Expedición Premium Fishing – Los 42 Lagos de los Secoyas",
    "tours.4.description": "El 'Santo Grial' de la pesca amazónica.",
    "tours.4.duration": "10 días",
    "tours.4.location": "Cuenca alta del Río Napo, Perú",
    "tours.4.whatsappMessage":
      "Hola, estoy interesado en el Turismo Pesca Profesional Premium Fishing – Los 42 Lagos de los Secoyas de 10 días, ¿Podrían brindarme más información, por favor?",

    // Tours Extremos page
    "extremeTours.hero.title": "Tours Extremos en la Amazonía",
    "extremeTours.hero.subtitle":
      "Expediciones intensas para quienes buscan experiencias auténticas, retadoras y seguras, guiadas por expertos locales con décadas de experiencia en la Amazonía.",
    "extremeTours.hero.whatsappButton": "Reservar por WhatsApp",
    "extremeTours.hero.allToursButton": "Ver Todos los Tours",
    "extremeTours.intro.description":
      "Los Tours Extremos de Selva Viva están diseñados para viajeros aventureros que buscan experiencias auténticas, retadoras y seguras, guiadas por expertos locales con décadas de experiencia en la Amazonía.",
    "extremeTours.button.reserve": "Reservar",
    "extremeTours.difficulty.extreme": "EXTREMO",
    "extremeTours.difficulty.veryDifficult": "MUY DIFÍCIL",
    "extremeTours.difficulty.difficult": "DIFÍCIL",
    "extremeTours.difficulty.moderate": "MODERADO",
    "extremeTours.safety.title": "Aventura extrema, con seguridad total",
    "extremeTours.safety.subtitle": "Tu seguridad es nuestra prioridad en cada expedición",
    "extremeTours.safety.certifiedGuides": "Guías amazónicos certificados",
    "extremeTours.safety.certifiedGuidesDesc": "Expertos locales con conocimiento profundo de la selva",
    "extremeTours.safety.equipment": "Equipos de seguridad incluidos",
    "extremeTours.safety.equipmentDesc": "Todo el equipo necesario para tu aventura segura",
    "extremeTours.safety.smallGroups": "Grupos pequeños",
    "extremeTours.safety.smallGroupsDesc": "Experiencias personalizadas con máximo 8 personas",
    "extremeTours.safety.localOperators": "Operadores locales en Iquitos",
    "extremeTours.safety.localOperatorsDesc": "Base de operaciones en el corazón de la Amazonía",
    "extremeTours.safety.experience": "Más de 40 años de experiencia",
    "extremeTours.safety.experienceDesc": "Décadas liderando expediciones amazónicas",
    "extremeTours.cta.title": "¿Listo para llevar tu aventura al siguiente nivel?",
    "extremeTours.cta.subtitle": "Reserva hoy tu tour extremo y vive la Amazonía como pocos se atreven.",
    "extremeTours.cta.button": "Contactar por WhatsApp",
    "extremeTours.tour1.name": "Expedición Selva Profunda",
    "extremeTours.tour1.duration": "5 días / 4 noches",
    "extremeTours.tour1.difficulty": "Alta",
    "extremeTours.tour1.description": "Adéntrate en lo más profundo de la selva amazónica con guías expertos",
    "extremeTours.tour2.name": "Supervivencia Amazónica",
    "extremeTours.tour2.duration": "4 días / 3 noches",
    "extremeTours.tour2.difficulty": "Muy Alta",
    "extremeTours.tour2.description": "Aprende técnicas de supervivencia en condiciones reales de la selva",
    "extremeTours.tour3.name": "Avistamiento de Fauna Amazónica",
    "extremeTours.tour3.duration": "3 días / 2 noches",
    "extremeTours.tour3.difficulty": "Media - Alta",
    "extremeTours.tour3.description":
      "Explora la selva amazónica en busca de fauna silvestre como tarántulas, reptiles, aves y otras especies únicas en su hábitat natural.",
    "extremeTours.tour4.name": "Fauna Salvaje Nocturna",
    "extremeTours.tour4.duration": "2 días / 1 noche",
    "extremeTours.tour4.difficulty": "Media",
    "extremeTours.tour4.description": "Descubre la vida salvaje amazónica en expediciones nocturnas",
    "extremeTours.tour5.name": "Rutas Secretas del Amazonas",
    "extremeTours.tour5.duration": "6 días / 5 noches",
    "extremeTours.tour5.difficulty": "Alta",
    "extremeTours.tour5.description": "Explora senderos vírgenes conocidos solo por comunidades locales",
    "extremeTours.tour6.name": "Trekking Extremo Amazónico",
    "extremeTours.tour6.duration": "4 días / 3 noches",
    "extremeTours.tour6.difficulty": "Muy Alta",
    "extremeTours.tour6.description": "Caminatas desafiantes por terrenos difíciles en la selva profunda",

    // Nosotros page - Hero
    "about.hero.title": "Selva Viva Amazon Expeditions",
    "about.hero.subtitle": "Pasión por la aventura, excelencia en expediciones",
    "about.hero.years": "40 años revelando los secretos del Amazonas",

    // Nosotros page - Section 1
    "about.intro.title": "Para conocer la selva, no basta con visitarla: hay que vivirla.",
    "about.intro.p1":
      "En Selva Viva, sabemos que la Amazonía no es solo un destino, es un organismo vivo que late, respira y transforma a quien se atreve a adentrarse en ella.",
    "about.intro.p2":
      "Por eso, no solo te llevamos de viaje; te sumergimos en una experiencia sensorial y espiritual donde tú eres el protagonista.",
    "about.intro.imageAlt": "Experiencia amazónica",

    // Nosotros page - Section 2
    "about.trajectory.title": "Nuestra trayectoria: Cuatro décadas de maestría amazónica",
    "about.trajectory.p1":
      "En Selva Viva no somos improvisados. Con más de 40 años recorriendo los ríos y bosques de Loreto, hemos perfeccionado el arte de la exploración.",
    "about.trajectory.p2":
      "Nuestra vasta experiencia nos ha otorgado la flexibilidad total para diseñar expediciones a la medida de tus sueños.",
    "about.trajectory.p3":
      "Tú decides cómo quieres descubrir los secretos de la selva peruana, y nosotros lo hacemos realidad con la seguridad y el respeto que solo los expertos pueden garantizar.",
    "about.trajectory.imageAlt": "Expedición amazónica",

    // Nosotros page - Section 3
    "about.choose.title": "Elige tu propia aventura",
    "about.choose.subtitle": "Experiencias a medida para cada tipo de viajero",
    "about.choose.iquitos": "Esencia de Iquitos",
    "about.choose.iquitosDesc": "City tours históricos para descubrir la joya del Amazonas.",
    "about.choose.conventional": "Turismo Convencional",
    "about.choose.conventionalDesc": "Encuentros mágicos con la biodiversidad en lodges exclusivos.",
    "about.choose.extreme": "Aventura Extrema",
    "about.choose.extremeDesc": "Desafía tus límites en lo más profundo de la selva amazónica.",
    "about.choose.ancestral": "Conexión Ancestral",
    "about.choose.ancestralDesc": "Convivencia auténtica con las comunidades Secoya (Río Napo) y Matsés (Río Gálvez).",
    "about.choose.fishing": "Pasión por la Pesca",
    "about.choose.fishingDesc": "Expediciones especializadas tras el mítico Tucunaré.",
    "about.choose.healing": "Sanación y Espíritu",
    "about.choose.healingDesc":
      "Ceremonias de Ayahuasca y vivencias esotéricas de sanación bajo la guía de maestros experimentados.",

    // Nosotros page - Section 4
    "about.trust.title": "¿Por qué confiar tu viaje a Selva Viva?",
    "about.trust.safety": "Seguridad Total",
    "about.trust.safetyDesc":
      "Contamos con equipos de primera y guías nativos expertos que conocen cada rincón del bosque.",
    "about.trust.flexibility": "Flexibilidad Absoluta",
    "about.trust.flexibilityDesc": "Creamos itinerarios personalizados según tus intereses y tiempo.",
    "about.trust.commitment": "Compromiso Local",
    "about.trust.commitmentDesc":
      "Somos operadores directos desde el corazón de Iquitos, garantizando un servicio impecable y responsable con la biodiversidad.",

    // Nosotros page - CTA
    "about.cta.title": "¿Listo para escribir tu propia historia en el Amazonas?",
    "about.cta.description":
      "No te conformes con un tour genérico. Solicita hoy tu tour personalizado y permítenos diseñar la experiencia de toda una vida.",
    "about.cta.button": "Solicitar tour personalizado",

    // Contact page - Hero
    "contact.hero.title": "Contacto",
    "contact.hero.subtitle": "Escríbenos y diseñamos tu aventura en la Amazonía a tu medida.",
    "contact.hero.whatsappButton": "Hablar por WhatsApp",
    "contact.hero.messageButton": "Enviar mensaje",

    // Contact page - Quick Contact Cards
    "contact.quickContact.whatsapp": "WhatsApp",
    "contact.quickContact.whatsappNumber": "+51 921 480 877",
    "contact.quickContact.whatsappDesc": "Respuesta rápida",
    "contact.quickContact.whatsappButton": "Abrir WhatsApp",
    "contact.quickContact.email": "Email",
    "contact.quickContact.emailAddress": "info@selvaviva.com",
    "contact.quickContact.emailButton": "Enviar correo",
    "contact.quickContact.location": "Ubicación",
    "contact.quickContact.locationCity": "Iquitos, Loreto",
    "contact.quickContact.locationCountry": "Amazonía Peruana",
    "contact.quickContact.locationDesc": "Operadores locales en el corazón del Amazonas",

    // Contact page - Form
    "contact.form.title": "Envíanos un mensaje",
    "contact.form.name": "Nombre y apellidos *",
    "contact.form.namePlaceholder": "Tu nombre completo",
    "contact.form.email": "Correo electrónico *",
    "contact.form.emailPlaceholder": "tu@email.com",
    "contact.form.whatsapp": "WhatsApp *",
    "contact.form.whatsappPlaceholder": "+51 999 999 999",
    "contact.form.type": "Tipo de experiencia *",
    "contact.form.typePlaceholder": "Selecciona una opción",
    "contact.form.typeOption1": "Tours",
    "contact.form.typeOption2": "Tours Extremos",
    "contact.form.typeOption3": "Experiencia personalizada",
    "contact.form.typeOption4": "Comunidad / Cultura",
    "contact.form.typeOption5": "Pesca deportiva",
    "contact.form.typeOption6": "Ayahuasca / Sanación",
    "contact.form.date": "Fecha tentativa (opcional)",
    "contact.form.message": "Mensaje *",
    "contact.form.messagePlaceholder": "Cuéntanos sobre tu experiencia ideal en la Amazonía...",
    "contact.form.sendWhatsapp": "Enviar por WhatsApp",
    "contact.form.successMessage": "¡Gracias! Te responderemos lo antes posible.",

    // Contact page - Schedule
    "contact.schedule.title": "Horario de atención",
    "contact.schedule.hours": "8:00 AM - 8:00 PM",
    "contact.schedule.response": "Tiempo promedio de respuesta: 5 - 30 min",

    // Contact page - FAQs
    "contact.faq.title": "Preguntas Frecuentes",
    "contact.faq.q1": "¿Con cuánta anticipación debo reservar?",
    "contact.faq.a1":
      "Te recomendamos reservar con al menos 2-3 semanas de anticipación para garantizar disponibilidad, especialmente en temporada alta (junio-septiembre). Para tours personalizados o grupos grandes, idealmente 1 mes antes.",
    "contact.faq.q2": "¿Puedo personalizar un tour?",
    "contact.faq.a2":
      "Sí, absolutamente. Contamos con 40 años de experiencia diseñando expediciones a medida. Podemos adaptar la duración, actividades, nivel de dificultad y alojamiento según tus intereses, condición física y presupuesto.",
    "contact.faq.q3": "¿Qué incluye normalmente una expedición?",
    "contact.faq.a3":
      "Nuestros tours incluyen: guías bilingües certificados, transporte fluvial y terrestre, alojamiento (lodge o campamento), todas las comidas, equipo de seguridad, permisos de ingreso a áreas protegidas y seguro básico. Detalles específicos varían por tour.",
    "contact.faq.q4": "¿Cómo funciona el pago y confirmación?",
    "contact.faq.a4":
      "Solicitamos un depósito del 30-50% para confirmar tu reserva, el saldo se paga antes o al inicio del tour. Aceptamos transferencias bancarias, PayPal y pagos en efectivo. Te enviaremos un itinerario detallado y lista de recomendaciones tras la confirmación.",

    // Contact page - Final CTA
    "contact.cta.title": "Tu aventura en la Amazonía empieza con un mensaje.",
    "contact.cta.subtitle": "Cuéntanos tu idea y armamos un itinerario seguro, auténtico y a tu medida.",
    "contact.cta.button": "Contactar por WhatsApp",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.tours": "Tours",
    "nav.extremeTours": "Extreme Tours",
    "nav.about": "About Us",
    "nav.contact": "Contact",

    // Header
    "header.changeToSpanish": "Change language to Spanish",
    "header.changeToEnglish": "Change language to English",
    "header.spanish": "Español",
    "header.english": "English",

    // Footer
    "footer.brand": "Selva Viva",
    "footer.description":
      "40 years exploring the heart of the Peruvian Amazon. We create authentic, safe and responsible expeditions, connecting travelers with nature, culture and biodiversity.",
    "footer.quickLinks": "Quick Links",
    "footer.information": "Information",
    "footer.contact": "Contact",
    "footer.faq": "FAQ",
    "footer.cancellation": "Cancellation Policy",
    "footer.terms": "Terms and Conditions",
    "footer.privacy": "Privacy Policy",
    "footer.responsibleTravel": "Responsible Travel",
    "footer.location": "Iquitos, Loreto – Peruvian Amazon",
    "footer.copyright": "© 2025 Selva Viva Amazon Expeditions. 40 years exploring the Amazon.",

    // Home page - Hero
    "home.hero.title": "Selva Viva Amazon Expeditions",
    "home.hero.subtitle": "Passion for adventure, excellence in expeditions",
    "home.hero.years": "40 years revealing the secrets of the Amazon",
    "home.hero.cta": "View Tours",
    "home.hero.whatsapp": "WhatsApp",

    // Home page - Quiénes somos
    "home.about.title": "A life dedicated to the Amazon",
    "home.about.description":
      "For more than four decades, Selva Viva has explored the rivers, forests and communities of the Peruvian Amazon. We are not amateurs: every expedition is designed with respect for nature, total safety and deep local knowledge.",
    "home.about.imageAlt": "Amazon guides leading expedition",

    // Home page - Qué nos hace únicos
    "home.unique.security": "Safety",
    "home.unique.securityDesc": "First-class equipment, certified guides and always active emergency protocols.",
    "home.unique.localKnowledge": "Local Knowledge",
    "home.unique.localKnowledgeDesc": "Direct operators from the heart of Iquitos.",
    "home.unique.nature": "Respect for Nature",
    "home.unique.natureDesc": "Responsible expeditions that protect biodiversity.",

    // Home page - Immersive quote
    "home.immersive.quote": "Every expedition is a story to be lived, not just observed.",

    // Home page - Elige cómo vivir
    "home.choose.title": "Choose how to experience the Amazon",
    "home.choose.subtitle": "Authentic experiences designed to connect with the Amazon rainforest.",
    "home.choose.culture": "Living Culture",
    "home.choose.cultureDesc": "Native communities and ancestral traditions.",
    "home.choose.wildlife": "Wildlife",
    "home.choose.wildlifeDesc": "Dolphin, monkey and exotic bird watching.",
    "home.choose.adventure": "Extreme Adventure",
    "home.choose.adventureDesc": "Camping, trekking and Amazon survival.",

    // Home page - Featured tours
    "home.featured.title": "Explore our featured expeditions",
    "home.featured.subtitle": "Authentic experiences designed to connect with the Amazon rainforest.",
    "home.featured.tourAlt": "Featured expedition",

    // Home page - Testimonials
    "home.testimonials.title": "What our travelers say",
    "home.testimonials.subtitle": "Real experiences from those who lived the Amazon with Selva Viva.",

    // Testimonials content
    "home.testimonials.1.name": "María González",
    "home.testimonials.1.time": "2 weeks ago",
    "home.testimonials.1.text":
      "An incredible experience. The guides know every corner of the jungle and made us feel safe at all times.",
    "home.testimonials.2.name": "Carlos Mendoza",
    "home.testimonials.2.time": "1 month ago",
    "home.testimonials.2.text":
      "Seeing pink dolphins in their natural habitat was magical. Selva Viva made a childhood dream come true.",
    "home.testimonials.3.name": "Ana Rodríguez",
    "home.testimonials.3.time": "3 weeks ago",
    "home.testimonials.3.text":
      "The connection with native communities was authentic and respectful. We learned so much about Amazonian culture.",
    "home.testimonials.4.name": "José Luis Paredes",
    "home.testimonials.4.time": "2 months ago",
    "home.testimonials.4.text":
      "Excellent organization and safety. The night walks were an adventure I will never forget.",
    "home.testimonials.5.name": "Patricia Vega",
    "home.testimonials.5.time": "1 week ago",
    "home.testimonials.5.text":
      "My family and I enjoyed every moment. The children were fascinated with the monkeys and macaws.",
    "home.testimonials.6.name": "Roberto Silva",
    "home.testimonials.6.time": "3 months ago",
    "home.testimonials.6.text":
      "As a photographer, I found spectacular scenes. The guides knew the best places to capture wildlife.",
    "home.testimonials.7.name": "Lucía Herrera",
    "home.testimonials.7.time": "2 weeks ago",
    "home.testimonials.7.text":
      "The local food was delicious and the explanations about medicinal plants surprised us all.",
    "home.testimonials.8.name": "Fernando Campos",
    "home.testimonials.8.time": "1 month ago",
    "home.testimonials.8.text":
      "A well-planned expedition. The lodge was comfortable and the team's attention impeccable.",
    "home.testimonials.9.name": "Daniela Torres",
    "home.testimonials.9.time": "4 weeks ago",
    "home.testimonials.9.text":
      "Living the Amazon this way is transformative. We returned with a new perspective on nature.",
    "home.testimonials.10.name": "Miguel Ángel Ruiz",
    "home.testimonials.10.time": "2 months ago",
    "home.testimonials.10.text":
      "The kayak ride on the river was exciting. We felt the immensity and beauty of the Amazon.",
    "home.testimonials.11.name": "Sofía Castillo",
    "home.testimonials.11.time": "1 week ago",
    "home.testimonials.11.text":
      "The 40 years of experience show. Every detail was taken care of and we felt very well accompanied.",
    "home.testimonials.12.name": "Alberto Morales",
    "home.testimonials.12.time": "3 weeks ago",
    "home.testimonials.12.text":
      "Watching the sunset from the river was one of the most beautiful moments of my life. Totally recommended.",
    "home.testimonials.13.name": "Valentina Soto",
    "home.testimonials.13.time": "2 months ago",
    "home.testimonials.13.text":
      "The night expedition allowed us to hear and feel the jungle in a unique way. A complete sensory experience.",
    "home.testimonials.14.name": "Javier Medina",
    "home.testimonials.14.time": "1 month ago",
    "home.testimonials.14.text":
      "Professionals from start to finish. Safety and respect for the ecosystem are a priority for Selva Viva.",
    "home.testimonials.15.name": "Carolina Ríos",
    "home.testimonials.15.time": "2 weeks ago",
    "home.testimonials.15.text":
      "An authentic adventure without sacrificing comfort. The perfect balance between wild nature and rest.",

    // Home page - CTA
    "home.cta.title": "Start your Amazon adventure today",
    "home.cta.subtitle":
      "Contact us to design your ideal expedition. Safety, authenticity and over 40 years of experience.",
    "home.cta.button": "Contact via WhatsApp",

    // Tours page
    "tours.hero.title": "Explore our Tours",
    "tours.hero.subtitle": "Authentic experiences in the heart of the Peruvian Amazon.",
    "tours.filter.all": "All",
    "tours.filter.adventure": "Adventure",
    "tours.filter.cultural": "Cultural",
    "tours.filter.wildlife": "Wildlife",
    "tours.viewDetails": "View Details",
    "tours.bookNow": "Book now",
    "tours.duration": "Duration",
    "tours.difficulty": "Difficulty",
    "tours.groupSize": "Group size",
    "tours.card.from": "From",
    "tours.card.viewDetails": "View Details",
    "tours.card.whatsapp": "WhatsApp",
    "tours.cta.title": "Not sure which tour to choose?",
    "tours.cta.subtitle": "Write to us and we'll help you plan your ideal adventure in the Amazon.",
    "tours.cta.button": "Contact via WhatsApp",
    "tours.badge.adventure": "Adventure",
    "tours.badge.extreme": "Extreme",
    "tours.badge.healing": "Healing",
    "tours.badge.cultural": "Cultural",
    "tours.badge.premium": "Premium",
    "tours.7.cardTitle": "Conventional Tourism",
    "tours.7.cardDescription":
      "Enjoy an authentic experience staying at our Lodge, designed to connect with the magic of the longest river in the world.",
    "tours.7.name": "Amazon Expedition: Nature and Living Culture",
    "tours.7.description":
      "Discover the unique beauty of the Amazon: biodiversity, ancestral culture and unforgettable landscapes in an authentic adventure",
    "tours.7.duration": "3 Days / 2 Nights",
    "tours.7.location": "Iquitos, Peru",
    "tours.7.whatsappMessage":
      "Hello, I am interested in the Conventional Tourism tour. Could you provide me with more information?",
    "tours.1.cardTitle": "Survival and Adventure Tourism",
    "tours.1.cardDescription":
      "This program is designed for those seeking total disconnection and a personal challenge. It combines the comfort of a jungle lodge with the adrenaline of extreme survival.",
    "tours.1.name": "Deep Jungle Expedition",
    "tours.1.description":
      "Total immersion in the jungle: survival, ancestral techniques and real challenges with expert native guides.",
    "tours.1.duration": "5 Days / 4 Nights",
    "tours.1.location": "Iquitos",
    "tours.1.whatsappMessage":
      "Hello, I am interested in the Extreme Survival Tour (5 days / 4 nights) in Iquitos. Could you provide me with more information, please?",
    "tours.6.cardTitle": "Ayahuasca Ceremony Tourism",
    "tours.6.cardDescription": "Spiritual connection guided by expert shamans in a safe and respectful environment.",
    "tours.6.name": "Healing Tourism – Ayahuasca Ceremony",
    "tours.6.description":
      "Healing in this space is the sacred reunion between your soul and the heartbeat of the cosmos.",
    "tours.6.duration": "5 days / 4 nights",
    "tours.6.location": "Iquitos",
    "tours.6.whatsappMessage":
      "Hello, I am interested in the Healing Tourism – Ayahuasca Ceremony, 5 days / 4 nights duration, in Iquitos. Could you provide me with more information?",
    "tours.3.cardTitle": "Matsés Tribe Tourism",
    "tours.3.cardDescription":
      "Living with the Matsés Tribe in the heart of the Amazon. Connect with the 'Guardians of the Jaguar' in their ancestral territory.",
    "tours.3.name": "Extreme Expedition: Living with the Matsés Tribe",
    "tours.3.description":
      "Extreme expedition living with the Matsés, known as the 'Guardians of the Jaguar', on the Peru-Brazil border. Experience their ancestral culture, survival techniques and sacred rituals.",
    "tours.3.duration": "10 Days / 9 Nights",
    "tours.3.location": "Iquitos",
    "tours.3.whatsappMessage":
      "Hello, I am interested in the Extreme Expedition: Living with the Matsés Tribe, 10 days / 9 nights in Iquitos. Could you provide me with more information, please?",
    "tours.4.cardTitle": "Professional Fishing Tourism",
    "tours.4.cardDescription": "Tours designed exclusively for the professional and passionate fisherman.",
    "tours.4.name": "Premium Fishing Expedition – The 42 Lakes of the Secoyas",
    "tours.4.description": "The 'Holy Grail' of Amazon fishing.",
    "tours.4.duration": "10 days",
    "tours.4.location": "Upper Napo River Basin, Peru",
    "tours.4.whatsappMessage":
      "Hello, I am interested in the Professional Fishing Tourism Premium Fishing – The 42 Lakes of the Secoyas for 10 days. Could you provide me with more information, please?",

    // Tours Extremos page
    "extremeTours.hero.title": "Extreme Tours in the Amazon",
    "extremeTours.hero.subtitle":
      "Intense expeditions for those seeking authentic, challenging and safe experiences, guided by local experts with decades of experience in the Amazon.",
    "extremeTours.hero.whatsappButton": "Book via WhatsApp",
    "extremeTours.hero.allToursButton": "View All Tours",
    "extremeTours.intro.description":
      "Selva Viva's Extreme Tours are designed for adventurous travelers seeking authentic, challenging and safe experiences, guided by local experts with decades of experience in the Amazon.",
    "extremeTours.button.reserve": "Book Now",
    "extremeTours.difficulty.extreme": "EXTREME",
    "extremeTours.difficulty.veryDifficult": "VERY DIFFICULT",
    "extremeTours.difficulty.difficult": "DIFFICULT",
    "extremeTours.difficulty.moderate": "MODERATE",
    "extremeTours.safety.title": "Extreme adventure, with total safety",
    "extremeTours.safety.subtitle": "Your safety is our priority on every expedition",
    "extremeTours.safety.certifiedGuides": "Certified Amazon Guides",
    "extremeTours.safety.certifiedGuidesDesc": "Local experts with deep knowledge of the jungle",
    "extremeTours.safety.equipment": "Safety Equipment Included",
    "extremeTours.safety.equipmentDesc": "All the equipment needed for your safe adventure",
    "extremeTours.safety.smallGroups": "Small Groups",
    "extremeTours.safety.smallGroupsDesc": "Personalized experiences with a maximum of 8 people",
    "extremeTours.safety.localOperators": "Local Operators in Iquitos",
    "extremeTours.safety.localOperatorsDesc": "Operations base in the heart of the Amazon",
    "extremeTours.safety.experience": "Over 40 years of experience",
    "extremeTours.safety.experienceDesc": "Decades leading Amazon expeditions",
    "extremeTours.cta.title": "Ready to take your adventure to the next level?",
    "extremeTours.cta.subtitle": "Book your extreme tour today and experience the Amazon like few dare to.",
    "extremeTours.cta.button": "Contact via WhatsApp",
    "extremeTours.tour1.name": "Deep Jungle Expedition",
    "extremeTours.tour1.duration": "5 days / 4 nights",
    "extremeTours.tour1.difficulty": "High",
    "extremeTours.tour1.description": "Venture into the depths of the Amazon rainforest with expert guides",
    "extremeTours.tour2.name": "Amazon Survival",
    "extremeTours.tour2.duration": "4 days / 3 nights",
    "extremeTours.tour2.difficulty": "Very High",
    "extremeTours.tour2.description": "Learn survival techniques in real jungle conditions",
    "extremeTours.tour3.name": "Amazon Wildlife Spotting",
    "extremeTours.tour3.duration": "3 days / 2 nights",
    "extremeTours.tour3.difficulty": "Medium - High",
    "extremeTours.tour3.description":
      "Explore the Amazon rainforest in search of wildlife such as tarantulas, reptiles, birds and other unique species in their natural habitat.",
    "extremeTours.tour4.name": "Nocturnal Wildlife",
    "extremeTours.tour4.duration": "2 days / 1 night",
    "extremeTours.tour4.difficulty": "Medium",
    "extremeTours.tour4.description": "Discover Amazon wildlife on night expeditions",
    "extremeTours.tour5.name": "Secret Amazon Routes",
    "extremeTours.tour5.duration": "6 days / 5 nights",
    "extremeTours.tour5.difficulty": "High",
    "extremeTours.tour5.description": "Explore virgin trails known only to local communities",
    "extremeTours.tour6.name": "Extreme Amazon Trekking",
    "extremeTours.tour6.duration": "4 days / 3 nights",
    "extremeTours.tour6.difficulty": "Very High",
    "extremeTours.tour6.description": "Challenging hikes through difficult terrain in the deep jungle",

    // About page - Hero
    "about.hero.title": "Selva Viva Amazon Expeditions",
    "about.hero.subtitle": "Passion for adventure, excellence in expeditions",
    "about.hero.years": "40 years revealing the secrets of the Amazon",

    // About page - Section 1
    "about.intro.title": "To know the jungle, it's not enough to visit it: you have to live it.",
    "about.intro.p1":
      "At Selva Viva, we know that the Amazon is not just a destination, it is a living organism that beats, breathes and transforms those who dare to enter it.",
    "about.intro.p2":
      "That's why we don't just take you on a trip; we immerse you in a sensory and spiritual experience where you are the protagonist.",
    "about.intro.imageAlt": "Amazonian experience",

    // About page - Section 2
    "about.trajectory.title": "Our trajectory: Four decades of Amazonian mastery",
    "about.trajectory.p1":
      "At Selva Viva we are not amateurs. With more than 40 years traveling the rivers and forests of Loreto, we have perfected the art of exploration.",
    "about.trajectory.p2":
      "Our vast experience has given us total flexibility to design expeditions tailored to your dreams.",
    "about.trajectory.p3":
      "You decide how you want to discover the secrets of the Peruvian jungle, and we make it a reality with the safety and respect that only experts can guarantee.",
    "about.trajectory.imageAlt": "Amazon expedition",

    // About page - Section 3
    "about.choose.title": "Choose your own adventure",
    "about.choose.subtitle": "Tailored experiences for every type of traveler",
    "about.choose.iquitos": "Essence of Iquitos",
    "about.choose.iquitosDesc": "Historical city tours to discover the jewel of the Amazon.",
    "about.choose.conventional": "Conventional Tourism",
    "about.choose.conventionalDesc": "Magical encounters with biodiversity in exclusive lodges.",
    "about.choose.extreme": "Extreme Adventure",
    "about.choose.extremeDesc": "Challenge your limits in the depths of the Amazon rainforest.",
    "about.choose.ancestral": "Ancestral Connection",
    "about.choose.ancestralDesc":
      "Authentic coexistence with the Secoya (Napo River) and Matsés (Gálvez River) communities.",
    "about.choose.fishing": "Passion for Fishing",
    "about.choose.fishingDesc": "Specialized expeditions after the mythical Tucunaré.",
    "about.choose.healing": "Healing and Spirit",
    "about.choose.healingDesc":
      "Ayahuasca ceremonies and esoteric healing experiences under the guidance of experienced masters.",

    // About page - Section 4
    "about.trust.title": "Why trust your trip to Selva Viva?",
    "about.trust.safety": "Total Safety",
    "about.trust.safetyDesc":
      "We have first-class equipment and expert native guides who know every corner of the forest.",
    "about.trust.flexibility": "Absolute Flexibility",
    "about.trust.flexibilityDesc": "We create personalized itineraries according to your interests and time.",
    "about.trust.commitment": "Local Commitment",
    "about.trust.commitmentDesc":
      "We are direct operators from the heart of Iquitos, guaranteeing impeccable service and responsible with biodiversity.",

    // About page - CTA
    "about.cta.title": "Ready to write your own story in the Amazon?",
    "about.cta.description":
      "Don't settle for a generic tour. Request your personalized tour today and let us design the experience of a lifetime.",
    "about.cta.button": "Request personalized tour",

    // Contact page - Hero
    "contact.hero.title": "Contact",
    "contact.hero.subtitle": "Write to us and we'll design your Amazon adventure tailored to you.",
    "contact.hero.whatsappButton": "Talk on WhatsApp",
    "contact.hero.messageButton": "Send message",

    // Contact page - Quick Contact Cards
    "contact.quickContact.whatsapp": "WhatsApp",
    "contact.quickContact.whatsappNumber": "+51 921 480 877",
    "contact.quickContact.whatsappDesc": "Quick response",
    "contact.quickContact.whatsappButton": "Open WhatsApp",
    "contact.quickContact.email": "Email",
    "contact.quickContact.emailAddress": "info@selvaviva.com",
    "contact.quickContact.emailButton": "Send email",
    "contact.quickContact.location": "Location",
    "contact.quickContact.locationCity": "Iquitos, Loreto",
    "contact.quickContact.locationCountry": "Peruvian Amazon",
    "contact.quickContact.locationDesc": "Local operators in the heart of the Amazon",

    // Contact page - Form
    "contact.form.title": "Send us a message",
    "contact.form.name": "Full name *",
    "contact.form.namePlaceholder": "Your full name",
    "contact.form.email": "Email address *",
    "contact.form.emailPlaceholder": "your@email.com",
    "contact.form.whatsapp": "WhatsApp *",
    "contact.form.whatsappPlaceholder": "+51 999 999 999",
    "contact.form.type": "Type of experience *",
    "contact.form.typePlaceholder": "Select an option",
    "contact.form.typeOption1": "Tours",
    "contact.form.typeOption2": "Extreme Tours",
    "contact.form.typeOption3": "Personalized experience",
    "contact.form.typeOption4": "Community / Culture",
    "contact.form.typeOption5": "Sport fishing",
    "contact.form.typeOption6": "Ayahuasca / Healing",
    "contact.form.date": "Tentative date (optional)",
    "contact.form.message": "Message *",
    "contact.form.messagePlaceholder": "Tell us about your ideal Amazon experience...",
    "contact.form.sendWhatsapp": "Send via WhatsApp",
    "contact.form.successMessage": "Thank you! We'll respond as soon as possible.",

    // Contact page - Schedule
    "contact.schedule.title": "Business hours",
    "contact.schedule.hours": "8:00 AM - 8:00 PM",
    "contact.schedule.response": "Average response time: 5 - 30 min",

    // Contact page - FAQs
    "contact.faq.title": "Frequently Asked Questions",
    "contact.faq.q1": "How far in advance should I book?",
    "contact.faq.a1":
      "We recommend booking at least 2-3 weeks in advance to guarantee availability, especially during high season (June-September). For personalized tours or large groups, ideally 1 month in advance.",
    "contact.faq.q2": "Can I customize a tour?",
    "contact.faq.a2":
      "Yes, absolutely. We have 40 years of experience designing custom expeditions. We can adapt the duration, activities, difficulty level and accommodation according to your interests, fitness level and budget.",
    "contact.faq.q3": "What does an expedition normally include?",
    "contact.faq.a3":
      "Our tours include: certified bilingual guides, river and land transportation, accommodation (lodge or camp), all meals, safety equipment, permits to enter protected areas and basic insurance. Specific details vary by tour.",
    "contact.faq.q4": "How does payment and confirmation work?",
    "contact.faq.a4":
      "We request a 30-50% deposit to confirm your reservation, the balance is paid before or at the start of the tour. We accept bank transfers, PayPal and cash payments. We'll send you a detailed itinerary and list of recommendations after confirmation.",

    // Contact page - Final CTA
    "contact.cta.title": "Your Amazon adventure starts with a message.",
    "contact.cta.subtitle": "Tell us your idea and we'll create a safe, authentic itinerary tailored to you.",
    "contact.cta.button": "Contact via WhatsApp",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es")

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "es" || savedLanguage === "en")) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
    // Update HTML lang attribute
    document.documentElement.lang = lang
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
