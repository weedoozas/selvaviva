"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Clock } from "lucide-react"
import { TourDetailModal } from "@/components/tour-detail-modal"
import { useLanguage } from "@/contexts/language-context"

function useTranslatedTours() {
  const { t, language } = useLanguage()

  const tours = [
    {
      id: 7,
      name: t("tours.7.name"),
      cardTitle: t("tours.7.cardTitle"),
      cardDescription: t("tours.7.cardDescription"),
      image: "/images/amazon-sunset-conventional.jpeg",
      duration: t("tours.7.duration"),
      location: t("tours.7.location"),
      price: 290,
      priceLabel: "$290 USD",
      priceUnit: "",
      rating: 4.9,
      badge: t("tours.badge.adventure"),
      description: t("tours.7.description"),
      whatsappText: "Expedición Amazonas",
      whatsappMessage: t("tours.7.whatsappMessage"),
      fullDetails: {
        title: t("tours.7.name"),
        cardTitle: t("tours.7.cardTitle"),
        cardDescription: t("tours.7.cardDescription"),
        duration: t("tours.7.duration"),
        location: t("tours.7.location"),
        operator: "Selva Viva Amazon Expeditions",
        description:
          language === "es"
            ? `Duración: 3 Días / 2 Noches\n\nOperado por: Selva Viva Amazon Expeditions (Iquitos, Perú)\n\nDisfruta de una experiencia auténtica alojado en nuestro Lodge, diseñado para conectar con la magia del río más largo del mundo.`
            : `Duration: 3 Days / 2 Nights\n\nOperated by: Selva Viva Amazon Expeditions (Iquitos, Peru)\n\nEnjoy an authentic experience staying at our Lodge, designed to connect with the magic of the longest river in the world.`,
        itinerary:
          language === "es"
            ? [
                {
                  type: "day-card",
                  day: "Día 1",
                  title: "Encuentro de Ríos y Selva Profunda",
                  activities: [
                    "Inicio de la Aventura: Recojo y traslado al Puerto de Bellavista Nanay, con una vista impresionante desde el Puente Nanay y una degustación de la gastronomía local.",
                    "Cultura Ancestral: Navegación por el Amazonas hasta la comunidad de los Boras, donde conoceremos sus danzas y artesanías.",
                    'Espectáculo Natural: Observación del "Choque de las Aguas" (Nanay y Amazonas).',
                    "Exploración: Arribo al Lodge y almuerzo típico. Por la tarde, caminata botánica para descubrir árboles gigantes y lianas.",
                    "Misterios Nocturnos: Cena y caminata nocturna en busca de tarántulas y fauna de la noche.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 2",
                  title: "Biodiversidad y Delfines del Amazonas",
                  activities: [
                    "Amanecer Amazónico: Excursión matutina para el avistamiento de aves tropicales.",
                    "Rescate y Conservación: Visita al centro de rescate animal (anacondas, perezosos, tucanes) y a la Isla de Monos Neyser, donde podrás interactuar con diversas especies.",
                    "Tradición: Degustación de tragos exóticos y medicina natural de la selva.",
                    "Momento Mágico: Búsqueda de delfines rosados y grises, con oportunidad de nadar en el Amazonas durante el atardecer.",
                    "Noche de Mitos: Cena y relatos de leyendas amazónicas.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 3",
                  title: "Tradición Yagua y Retorno",
                  activities: [
                    "Destreza Nativa: Visita a la comunidad de los Yaguas, aprendiendo el uso de la cerbatana (pucuna) y compartiendo sus costumbres.",
                    "Pesca de pirañas y otras especies.",
                    "Despedida: Almuerzo en el Lodge y navegación de retorno hacia Iquitos.",
                    "Fin del viaje: Traslado al puerto y bus a la ciudad, llegando aproximadamente a las 5:30 PM.",
                  ],
                },
              ]
            : [
                {
                  type: "day-card",
                  day: "Day 1",
                  title: "Meeting of Rivers and Deep Jungle",
                  activities: [
                    "Start of Adventure: Pickup and transfer to Bellavista Nanay Port, with an impressive view from Nanay Bridge and a taste of local gastronomy.",
                    "Ancestral Culture: Navigation on the Amazon to the Boras community, where we will learn about their dances and crafts.",
                    'Natural Spectacle: Observation of the "Clash of Waters" (Nanay and Amazon).',
                    "Exploration: Arrival at the Lodge and typical lunch. In the afternoon, botanical walk to discover giant trees and vines.",
                    "Night Mysteries: Dinner and night walk in search of tarantulas and nocturnal wildlife.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 2",
                  title: "Biodiversity and Amazon Dolphins",
                  activities: [
                    "Amazon Dawn: Morning excursion for tropical bird watching.",
                    "Rescue and Conservation: Visit to the animal rescue center (anacondas, sloths, toucans) and Neyser Monkey Island, where you can interact with various species.",
                    "Tradition: Tasting of exotic drinks and natural jungle medicine.",
                    "Magical Moment: Search for pink and gray dolphins, with the opportunity to swim in the Amazon at sunset.",
                    "Night of Myths: Dinner and tales of Amazon legends.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 3",
                  title: "Yagua Tradition and Return",
                  activities: [
                    "Native Skills: Visit to the Yagua community, learning how to use the blowgun (pucuna) and sharing their customs.",
                    "Piranha and other species fishing.",
                    "Farewell: Lunch at the Lodge and navigation back to Iquitos.",
                    "End of trip: Transfer to the port and bus to the city, arriving approximately at 5:30 PM.",
                  ],
                },
              ],
        pricing: {
          title: language === "es" ? "Costo por persona" : "Cost per person",
          options: [
            { type: language === "es" ? "Pasajero Individual" : "Individual Passenger", price: "$320 USD" },
            {
              type: language === "es" ? "Dos Personas / Tres personas" : "Two People / Three People",
              price: "$290 USD",
            },
            { type: language === "es" ? "Grupos (4 a más personas)" : "Groups (4+ people)", price: "$265 USD" },
            { type: language === "es" ? "Niños (5 a 11 años)" : "Children (5-11 years)", price: "$150 USD" },
          ],
          note:
            language === "es"
              ? "Los costos pueden variar durante festividades locales como San Juan en junio, Fiesta de La Purísima en Diciembre. Reservar con más de 30 días puede generar descuentos de 'Early Bird'."
              : "Costs may vary during local festivals such as San Juan in June, Fiesta de La Purísima in December. Booking more than 30 days in advance may generate 'Early Bird' discounts.",
        },
        notIncluded:
          language === "es"
            ? [
                "Traslados: Recojo del hotel/aeropuerto, traslados terrestres y navegación en botes típicos (pamacari).",
                "Alojamiento: 02 noches en nuestro Lodge en habitaciones con baño y ducha privada.",
                "Alimentación: Pensión completa (02 desayunos, 03 almuerzos y 02 cenas tipo autoservicio).",
                "Actividades: Todas las mencionadas en el itinerario (Boras, Yaguas, Isla de Monos, Delfines, caminatas nocturnas, etc.).",
                "Equipamiento: Botas de jebe y chalecos salvavidas.",
                "Guía: Guía profesional especializado en selva (español/inglés).",
              ]
            : [
                "Transfers: Hotel/airport pickup, ground transfers and navigation in typical boats (pamacari).",
                "Accommodation: 02 nights at our Lodge in rooms with private bathroom and shower.",
                "Meals: Full board (02 breakfasts, 03 lunches and 02 self-service dinners).",
                "Activities: All mentioned in the itinerary (Boras, Yaguas, Monkey Island, Dolphins, night walks, etc.).",
                "Equipment: Rubber boots and life jackets.",
                "Guide: Professional guide specialized in jungle (Spanish/English).",
              ],
        whatIsNotIncluded: {
          title: language === "es" ? "Lo que no incluye" : "What is not included",
          items:
            language === "es"
              ? [
                  "Pasajes aéreos: Vuelos nacionales o internacionales desde/hacia la ciudad de Iquitos.",
                  "Consumos de bar: Bebidas alcohólicas (cervezas, tragos cortos), gaseosas o agua embotellada adicional fuera de las comidas.",
                  "Impuestos aeroportuarios: Tasas que pudieran aplicar en el aeropuerto de Iquitos.",
                  "Propinas: Gratificaciones para el personal del Lodge o guías (totalmente voluntario).",
                  "Gastos personales: Compras de artesanías, snacks adicionales o servicios no mencionados en el programa.",
                  "Seguro de viaje: Se recomienda que cada viajero cuente con su propio seguro de salud o accidentes.",
                  "Alojamiento en la ciudad: Noches de hotel en la ciudad de Iquitos antes o después del tour (a menos que se solicite como un servicio adicional).",
                ]
              : [
                  "Airfare: National or international flights to/from Iquitos.",
                  "Bar consumption: Alcoholic beverages (beers, short drinks), soft drinks or additional bottled water outside meals.",
                  "Airport taxes: Fees that may apply at Iquitos airport.",
                  "Tips: Gratuities for Lodge staff or guides (completely voluntary).",
                  "Personal expenses: Purchases of crafts, additional snacks or services not mentioned in the program.",
                  "Travel insurance: It is recommended that each traveler have their own health or accident insurance.",
                  "City accommodation: Hotel nights in Iquitos before or after the tour (unless requested as an additional service).",
                ],
        },
        selvaVivaRecommendation: {
          title: language === "es" ? "Recomendación para Selva Viva" : "Selva Viva Recommendation",
          content:
            language === "es"
              ? "Como operadores directos, podemos ayudarte a gestionar tu hotel en Iquitos o recomendarte los mejores vuelos si lo necesitas. ¡Queremos que tu única preocupación sea disfrutar!"
              : "As direct operators, we can help you manage your hotel in Iquitos or recommend the best flights if you need. We want your only concern to be enjoying!",
        },
        clientImportantNotes: {
          title: language === "es" ? "Notas importantes para el cliente" : "Important notes for the client",
          notes:
            language === "es"
              ? [
                  "Flexibilidad: Si el turista desea una experiencia más corta o más larga, contamos con opciones de 2D/1N o expediciones de supervivencia de 4 a 10 días. Solo deben pedir las opciones personalizadas.",
                ]
              : [
                  "Flexibility: If the tourist wants a shorter or longer experience, we have 2D/1N options or survival expeditions from 4 to 10 days. Just ask for customized options.",
                ],
        },
        specialNote:
          language === "es"
            ? "Como operadores directos, podemos ayudarte a gestionar tu hotel en Iquitos o recomendarte los mejores vuelos si lo necesitas. ¡Queremos que tu única preocupación sea disfrutar!"
            : "As direct operators, we can help you manage your hotel in Iquitos or recommend the best flights if you need. We want your only concern to be enjoying!",
        importantNotesTitle:
          language === "es" ? "Notas importantes para el cliente:" : "Important notes for the client:",
        importantNotes:
          language === "es"
            ? [
                "Flexibilidad: Si el turista desea una experiencia más corta o más larga, contamos con opciones de 2D/1N o expediciones de supervivencia de 4 a 10 días. Solo deben pedir las opciones personalizadas.",
              ]
            : [
                "Flexibility: If the tourist wants a shorter or longer experience, we have 2D/1N options or survival expeditions from 4 to 10 days. Just ask for customized options.",
              ],
        packingList: {
          title:
            language === "es" ? "¿Qué traer a tu Expedición Amazónica?" : "What to bring to your Amazon Expedition?",
          intro:
            language === "es"
              ? "Para disfrutar al máximo de Iquitos y nuestro Lodge, te recomendamos preparar una maleta ligera con los siguientes esenciales:"
              : "To fully enjoy Iquitos and our Lodge, we recommend packing a light bag with the following essentials:",
          categories:
            language === "es"
              ? [
                  {
                    title: "Ropa Recomendada",
                    items: [
                      "Camisas/Polos de manga larga: De tela ligera y de secado rápido (tipo dry-fit) para protegerte de los insectos y el sol.",
                      "Pantalones largos ligeros: Evita los jeans (demoran mucho en secar); prefiere pantalones de trekking o tela delgada.",
                      "Ropa de baño: Indispensable para disfrutar de nuestra piscina y nadar en el Río Amazonas.",
                      "Calzado: Un par de zapatillas cómodas con buen agarre y sandalias para descansar en el Lodge. (Nosotros proveemos botas de goma para las caminatas en zonas lodosas).",
                      "Sombrero o gorra: De ala ancha para proteger el rostro y el cuello.",
                    ],
                  },
                  {
                    type: "day-card",
                    title: "Protección y Salud",
                    items: [
                      "Repelente de insectos: Con al menos 30% de DEET para mayor efectividad.",
                      "Bloqueador solar: Biodegradable de preferencia para no afectar el ecosistema.",
                      "Poncho de lluvia o impermeable: En la selva, la lluvia puede aparecer en cualquier momento (incluso en 'verano').",
                      "Botiquín personal: Medicamentos básicos (antihistamínicos, analgésicos) y tus medicinas de uso diario.",
                    ],
                  },
                  {
                    type: "day-card",
                    title: "Equipo de Exploración",
                    items: [
                      "Linterna frontal o de mano: Fundamental para nuestras caminatas nocturnas en busca de fauna.",
                      "Cámara y binoculares: Para no perderte los detalles de las aves y monos en las copas de los árboles.",
                      "Batería externa (Powerbank): Aunque tenemos energía en el Lodge, siempre es útil para tus dispositivos durante las excursiones largas.",
                      "Bolsas secas (Dry bags): O bolsas de plástico con cierre para proteger tu celular y cámara de la humedad o la lluvia.",
                    ],
                  },
                  {
                    type: "day-card",
                    title: "Extras Importantes",
                    items: [
                      "Dinero en efectivo (Soles): Para comprar artesanías en las comunidades nativas y propinas (muchos lugares en la selva no aceptan tarjetas).",
                      "Documento de identidad: DNI o Pasaporte original.",
                      "Botella de agua reutilizable: Ayúdanos a reducir el uso de plástico en la Amazonía.",
                    ],
                  },
                ]
              : [
                  {
                    title: "Recommended Clothing",
                    items: [
                      "Long sleeve shirts/polos: Light, quick-dry fabric (dry-fit type) to protect from insects and sun.",
                      "Light long pants: Avoid jeans (take too long to dry); prefer trekking pants or thin fabric.",
                      "Swimwear: Essential for enjoying our pool and swimming in the Amazon River.",
                      "Footwear: A pair of comfortable sneakers with good grip and sandals to rest at the Lodge. (We provide rubber boots for walks in muddy areas).",
                      "Hat or cap: Wide-brimmed to protect face and neck.",
                    ],
                  },
                  {
                    type: "day-card",
                    title: "Protection and Health",
                    items: [
                      "Insect repellent: With at least 30% DEET for greater effectiveness.",
                      "Sunscreen: Biodegradable preferred to not affect the ecosystem.",
                      "Rain poncho or raincoat: In the jungle, rain can appear at any time (even in 'summer').",
                      "Personal first aid kit: Basic medications (antihistamines, painkillers) and your daily medicines.",
                    ],
                  },
                  {
                    type: "day-card",
                    title: "Exploration Equipment",
                    items: [
                      "Headlamp or flashlight: Essential for our night walks in search of wildlife.",
                      "Camera and binoculars: To not miss the details of birds and monkeys in the treetops.",
                      "Power bank: Although we have electricity at the Lodge, it's always useful for your devices during long excursions.",
                      "Dry bags: Or ziplock plastic bags to protect your phone and camera from humidity or rain.",
                    ],
                  },
                  {
                    type: "day-card",
                    title: "Important Extras",
                    items: [
                      "Cash (Soles): To buy crafts in native communities and tips (many places in the jungle don't accept cards).",
                      "ID: Original DNI or Passport.",
                      "Reusable water bottle: Help us reduce plastic use in the Amazon.",
                    ],
                  },
                ],
        },
        expertTip:
          language === "es"
            ? "En la selva, menos es más. Trata de traer solo lo necesario en una mochila cómoda para facilitar los traslados en los botes pamacari."
            : "In the jungle, less is more. Try to bring only the essentials in a comfortable backpack to make transfers in pamacari boats easier.",
        closingMessage:
          language === "es"
            ? "Somos una agencia operadora local con 40 años de trayectoria en Iquitos, lo que garantiza el mejor precio sin intermediarios. Contamos con lodge propio, botes, guías nativos certificados y un profundo compromiso con la conservación del ecosistema amazónico. ¡Selva Viva Amazon Expeditions te espera!"
            : "We are a local tour operator with 40 years of experience in Iquitos, which guarantees the best price without intermediaries. We have our own lodge, boats, certified native guides and a deep commitment to the conservation of the Amazon ecosystem. Selva Viva Amazon Expeditions awaits you!",
      },
    },
    {
      id: 1,
      name: t("tours.1.name"),
      cardTitle: t("tours.1.cardTitle"),
      cardDescription: t("tours.1.cardDescription"),
      image: "/deep-amazon-rainforest-expedition.jpg",
      duration: t("tours.1.duration"),
      location: t("tours.1.location"),
      price: 580,
      priceLabel: "$580 USD",
      priceUnit: "",
      rating: 4.8,
      badge: t("tours.badge.extreme"),
      description: t("tours.1.description"),
      whatsappText: "Expedición Selva Profunda",
      whatsappMessage: t("tours.1.whatsappMessage"),
      fullDetails: {
        title:
          language === "es"
            ? "Turismo de Supervivencia y Aventura – Selva Profunda"
            : "Survival and Adventure Tourism – Deep Jungle",
        duration: t("tours.1.duration"),
        destination:
          language === "es"
            ? "Iquitos – Nauta – Río Yarapa – Reserva Amazónica"
            : "Iquitos – Nauta – Yarapa River – Amazon Reserve",
        level: language === "es" ? "Aventura y Supervivencia (Intenso)" : "Adventure and Survival (Intense)",
        description: t("tours.1.cardDescription"),
        itinerary:
          language === "es"
            ? [
                {
                  type: "day-card",
                  day: "Día 1",
                  title: "Inmersión en el Corazón de la Selva",
                  activities: [
                    "Traslado: Recojo en el aeropuerto/hotel de Iquitos y traslado terrestre a la ciudad de Nauta (1.5 horas)",
                    "Expedición Fluvial: Navegación de 2 horas por los ríos Marañón, Ucayali y el Río Amazonas. Avistamiento de biodiversidad",
                    "Llegada al Albergue: Briefing de seguridad, entrega de habitaciones y almuerzo",
                    "Tarde: Primera caminata ecoturística para reconocimiento de flora y fauna",
                    "Noche: Safari nocturno para observar tarántulas, insectos, ranas gigantes y serpientes",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 2",
                  title: "Pesca de Pirañas y Nado con Delfines",
                  activities: [
                    "Madrugada (5:00 AM): Amanecer en el río Yarapa y avistamiento de aves (Papagayos)",
                    "Mañana: Pesca artesanal de Pirañas. El chef preparará tu pesca para el almuerzo",
                    "Tarde: Observación y nado con delfines rosados y grises durante el atardecer",
                    "Noche: Salida en busca de caimanes y aprendizaje de pesca nocturna con flecha",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 3",
                  title: "El Desafío de la Supervivencia (Exploración y Camping Salvaje)",
                  activities: [
                    "Mañana: Desayuno, preparación del equipo para camping salvaje e ingreso a la profundidad misteriosa de la selva.",
                    "Tarde: Arriba al punto donde instalaremos el campamento e inicio de la Aventura Extrema.",
                    "Taller práctico de construcción de chozas y refugios naturales",
                    "Búsqueda de jabalíes salvajes (huanganas), capibaras o ronsocos",
                    "Exploración nocturna para avistamiento de los animales que pueda mostrar la mágica selva amazónica",
                    "Pernocte Camping en el refugio construido por los participantes",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 4",
                  title: "Saberes Ancestrales y Etnobotánica",
                  activities: [
                    "Mañana: Desayuno típico en la selva y caminata más profunda selva adentro para seguir explorando y observando más animales",
                    "Identificación de plantas medicinales y obtención de agua de lianas",
                    "Enseñanzas de cacería con trampas ecológicas y técnicas de rastreo",
                    "Pernocte Camping: cena especial y fogata de historias y mitos amazónicos",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 5",
                  title: "Despedida y Retorno a Iquitos",
                  activities: [
                    "Mañana: Desayuno en la selva rodeado de cantos de aves. Desinstalación del campamento y retorno al albergue",
                    "Llegada al albergue y almuerzo.",
                    "Retorno: Navegación hacia Nauta y traslado final al aeropuerto de Iquitos u hotel",
                    "En caso de quedarse una noche en Iquitos, cena de despedida",
                    "Traslado al aeropuerto",
                  ],
                },
              ]
            : [
                {
                  type: "day-card",
                  day: "Day 1",
                  title: "Immersion in the Heart of the Jungle",
                  activities: [
                    "Transfer: Pickup at Iquitos airport/hotel and ground transfer to Nauta city (1.5 hours)",
                    "River Expedition: 2-hour navigation through Marañón, Ucayali and Amazon Rivers. Biodiversity sighting",
                    "Arrival at Lodge: Safety briefing, room delivery and lunch",
                    "Afternoon: First ecotourism walk for flora and fauna recognition",
                    "Night: Night safari to observe tarantulas, insects, giant frogs and snakes",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 2",
                  title: "Piranha Fishing and Swimming with Dolphins",
                  activities: [
                    "Early morning (5:00 AM): Sunrise on Yarapa river and bird watching (Parrots)",
                    "Morning: Artisanal Piranha fishing. The chef will prepare your catch for lunch",
                    "Afternoon: Observation and swimming with pink and gray dolphins during sunset",
                    "Night: Search for caimans and learning night fishing with arrow",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 3",
                  title: "The Survival Challenge (Exploration and Wild Camping)",
                  activities: [
                    "Morning: Breakfast, equipment preparation for wild camping and entry into the mysterious depth of the jungle.",
                    "Afternoon: Arrival at the point where we will set up camp and start the Extreme Adventure.",
                    "Practical workshop on building huts and natural shelters",
                    "Search for wild boars (huanganas), capybaras or ronsocos",
                    "Night exploration for sighting animals that the magical Amazon jungle can show",
                    "Overnight Camping in the shelter built by participants",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 4",
                  title: "Ancestral Knowledge and Ethnobotany",
                  activities: [
                    "Morning: Typical breakfast in the jungle and deeper walk into the jungle to continue exploring and observing more animals",
                    "Identification of medicinal plants and obtaining water from vines",
                    "Hunting teachings with ecological traps and tracking techniques",
                    "Overnight Camping: special dinner and bonfire of Amazonian stories and myths",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 5",
                  title: "Farewell and Return to Iquitos",
                  activities: [
                    "Morning: Breakfast in the jungle surrounded by bird songs. Camp removal and return to the lodge",
                    "Arrival at the lodge and lunch.",
                    "Return: Navigation to Nauta and final transfer to Iquitos airport or hotel",
                    "In case of staying one night in Iquitos, farewell dinner",
                    "Transfer to airport",
                  ],
                },
              ],
        recommendations: {
          title: language === "es" ? "Recomendaciones para el viaje" : "Travel recommendations",
          items:
            language === "es"
              ? [
                  "Ropa: Camisas de manga larga y pantalones largos (colores claros), repelente con DEET, bloqueador solar.",
                  "Calzado: Botas de caucho (se suelen proveer en el albergue) y calzado cómodo para el descanso.",
                  "Esencial: Linterna frontal, batería externa (power bank) y cámara con protección para la humedad.",
                ]
              : [
                  "Clothing: Long sleeve shirts and long pants (light colors), DEET repellent, sunscreen.",
                  "Footwear: Rubber boots (usually provided at the lodge) and comfortable shoes for rest.",
                  "Essential: Headlamp, power bank and camera with humidity protection.",
                ],
        },
        pricing: {
          title: language === "es" ? "Costo por persona" : "Cost per person",
          options: [
            { type: language === "es" ? "De 1 a 5 personas" : "1 to 5 people", price: "$750 USD" },
            { type: language === "es" ? "Más de 6 personas" : "6+ people", price: "$580 USD" },
            { type: language === "es" ? "Tour privado (1 persona)" : "Private tour (1 person)", price: "$1,800 USD" },
          ],
          note:
            language === "es"
              ? "Los costos pueden variar durante festividades locales como San Juan en junio, Fiesta de La Purísima en Diciembre. Reservar con más de 30 días puede generar descuentos de 'Early Bird'."
              : "Costs may vary during local festivals such as San Juan in June, Fiesta de La Purísima in December. Booking more than 30 days in advance may generate 'Early Bird' discounts.",
        },
        notIncluded:
          language === "es"
            ? [
                "Boletos de avión (Lima - Iquitos - Lima).",
                "Bebidas alcohólicas o gaseosas adicionales en el lodge.",
                "Propinas para el personal.",
                "Seguro de viaje (obligatorio para esta modalidad de 2 noches en selva).",
              ]
            : [
                "Airplane tickets (Lima - Iquitos - Lima).",
                "Alcoholic beverages or additional soft drinks at the lodge.",
                "Tips for staff.",
                "Travel insurance (mandatory for this 2-night jungle modality).",
              ],
        includesInfo: {
          title:
            language === "es"
              ? "¿QUÉ INCLUYE EL TOUR? (Modalidad 2 Noches en Selva)"
              : "WHAT DOES THE TOUR INCLUDE? (2 Nights in Jungle Modality)",
          subtitle:
            language === "es"
              ? "El costo es bajo la modalidad 'Todo Incluido' desde tu llegada a Iquitos hasta tu retorno al aeropuerto."
              : "The cost is under the 'All Inclusive' modality from your arrival in Iquitos until your return to the airport.",
          sections:
            language === "es"
              ? [
                  {
                    icon: "🚢",
                    title: "Traslados y Logística Fluvial",
                    items: [
                      "Transporte Terrestre: Recojo en el aeropuerto o hotel en Iquitos y traslado privado hasta el puerto de Nauta (ida y vuelta).",
                      "Navegación en Selva: Bote motorizado exclusivo durante los 5 días para navegar los ríos Amazonas, Marañón, Ucayali y Yarapa, permitiendo el acceso a zonas de selva primaria virgen.",
                    ],
                  },
                  {
                    icon: "⛺",
                    title: "Alojamiento (Mix Confort y Supervivencia)",
                    items: [
                      "2 Noches en Lodge: Habitaciones seguras con mosquiteros y servicios básicos (Noches 1 y 4).",
                      "2 Noches de Pernocte en Selva: Experiencia de supervivencia en la selva profunda (Noches 3 y 4). Incluye el material para la construcción de refugios naturales y equipo básico de campamento.",
                    ],
                  },
                  {
                    icon: "🍲",
                    title: "Alimentación de Expedición",
                    items: [
                      "Pensión Completa: Todas las comidas (desayunos, almuerzos y cenas).",
                      "Cocina de Selva: Experiencia de preparar la pesca del día (pirañas u otros peces) y uso de técnicas ancestrales como el asado en hojas de bijao.",
                      "Hidratación: Agua potable purificada disponible en todo momento y técnicas para obtener agua de lianas.",
                    ],
                  },
                  {
                    icon: "🏹",
                    title: "Instrucción y Actividades de Aventura",
                    items: [
                      "Taller de Refugios: Enseñanza práctica para construir chozas resistentes utilizando solo materiales del entorno (palmas y lianas).",
                      "Técnicas de Caza y Pesca: rastreo de huellas de animales y aprendizaje de pesca nocturna con flecha.",
                      "Botánica de Supervivencia: Caminatas para identificar plantas medicinales, repelentes naturales y plantas comestibles.",
                    ],
                  },
                  {
                    icon: "🛡️",
                    title: "Seguridad y Equipamiento",
                    items: [
                      "Guía Experto: Guía nativo bilingüe certificado en supervivencia y conocedor profundo de la zona del Yarapa.",
                      "Equipo Especializado: Botas de caucho, chalecos salvavidas de alta flotación, equipos de pesca artesanal y botiquín de primeros auxilios.",
                      "Tasas: Pago de derechos de entrada a zonas reservadas y aportes a las comunidades ribereñas visitadas.",
                    ],
                  },
                ]
              : [
                  {
                    icon: "🚢",
                    title: "Transfers and River Logistics",
                    items: [
                      "Ground Transportation: Pickup at Iquitos airport or hotel and private transfer to Nauta port (round trip).",
                      "Jungle Navigation: Exclusive motorized boat for 5 days to navigate the Amazon, Marañón, Ucayali and Yarapa rivers, allowing access to virgin primary jungle areas.",
                    ],
                  },
                  {
                    icon: "⛺",
                    title: "Accommodation (Mix Comfort and Survival)",
                    items: [
                      "2 Nights at Lodge: Safe rooms with mosquito nets and basic services (Nights 1 and 4).",
                      "2 Nights Camping in Jungle: Survival experience in the deep jungle (Nights 3 and 4). Includes material for building natural shelters and basic camping equipment.",
                    ],
                  },
                  {
                    icon: "🍲",
                    title: "Expedition Food",
                    items: [
                      "Full Board: All meals (breakfasts, lunches and dinners).",
                      "Jungle Cooking: Experience preparing the day's catch (piranhas or other fish) and using ancestral techniques such as roasting in bijao leaves.",
                      "Hydration: Purified drinking water available at all times and techniques to obtain water from vines.",
                    ],
                  },
                  {
                    icon: "🏹",
                    title: "Instruction and Adventure Activities",
                    items: [
                      "Shelter Workshop: Practical teaching to build resistant huts using only materials from the environment (palms and vines).",
                      "Hunting and Fishing Techniques: animal tracking and learning night fishing with arrow.",
                      "Survival Botany: Walks to identify medicinal plants, natural repellents and edible plants.",
                    ],
                  },
                  {
                    icon: "🛡️",
                    title: "Safety and Equipment",
                    items: [
                      "Expert Guide: Bilingual native guide certified in survival and deep knower of the Yarapa area.",
                      "Specialized Equipment: Rubber boots, high flotation life jackets, artisanal fishing equipment and first aid kit.",
                      "Fees: Payment of entrance fees to reserved areas and contributions to visited riverside communities.",
                    ],
                  },
                ],
        },
      },
    },
    {
      id: 6,
      name: t("tours.6.name"),
      cardTitle: t("tours.6.cardTitle"),
      cardDescription: t("tours.6.cardDescription"),
      image: "/images/ceremonia-20de-20ayahuasca.jpg",
      duration: t("tours.6.duration"),
      location: t("tours.6.location"),
      price: 950,
      priceLabel: "$950 USD",
      priceUnit: "",
      rating: 5.0,
      badge: t("tours.badge.healing"),
      description: t("tours.6.description"),
      whatsappText: "Ceremonia Ayahuasca",
      whatsappMessage: t("tours.6.whatsappMessage"),
      fullDetails: {
        title:
          language === "es"
            ? "Programa de Sanación e Integración (5 Días / 4 Noches)"
            : "Healing and Integration Program (5 Days / 4 Nights)",
        duration: t("tours.6.duration"),
        location: t("tours.6.location"),
        description: ``,
        introCards:
          language === "es"
            ? [
                {
                  type: "day-card",
                  content: `🌿 **¿Por qué es Sanación?**\n\nLa sanación en este espacio es el sagrado reencuentro entre tu alma y el latido del cosmos. Es un proceso de limpieza y ordenamiento interno que te permite regresar a tu vida cotidiana con una identidad más auténtica y un corazón más ligero.\n\nActúa en tres niveles fundamentales:\n\n**A nivel emocional:** Permite liberar bloqueos, traumas y duelos que han quedado atrapados en el subconsciente.\n\n**A nivel mental:** Al "silenciar" la mente, ayudándote a romper ciclos negativos y pensamientos negativos y limitantes.\n\n**A nivel espiritual:** Restaura la armonía entre tu cuerpo y tu propósito de vida, devolviéndote el equilibrio y la paz interior.`,
                },
                {
                  type: "day-card",
                  content: `🔥 **La Necesidad de una Mentora**\n\nLa presencia de una Mentora es el puente esencial entre el mundo de las visiones y la realidad terrenal.\n\nElla te brinda contención y claridad, ayudándote a traducir el lenguaje simbólico de las plantas en sabiduría práctica para una transformación de vida duradera.`,
                },
              ]
            : [
                {
                  type: "day-card",
                  content: `🌿 **Why is it Healing?**\n\nHealing in this space is the sacred reunion between your soul and the heartbeat of the cosmos. It is a process of cleansing and internal ordering that allows you to return to your daily life with a more authentic identity and a lighter heart.\n\nIt acts on three fundamental levels:\n\n**On an emotional level:** It allows you to release blockages, traumas and grief that have been trapped in the subconscious.\n\n**On a mental level:** By "silencing" the mind, helping you break negative cycles and negative and limiting thoughts.\n\n**On a spiritual level:** It restores harmony between your body and your life purpose, returning balance and inner peace.`,
                },
                {
                  type: "day-card",
                  content: `🔥 **The Need for a Mentor**\n\nThe presence of a Mentor is the essential bridge between the world of visions and earthly reality.\n\nShe provides you with containment and clarity, helping you translate the symbolic language of plants into practical wisdom for lasting life transformation.`,
                },
              ],
        itinerary:
          language === "es"
            ? [
                {
                  type: "day-card",
                  day: "Día 1",
                  title: "Conexión y Apertura de Intenciones",
                  activities: [
                    "Recojo: Traslado del aeropuerto/hotel al Puerto Bellavista – Nanay.",
                    "Circuito Turístico: Parada en el Puente Nanay y breve parada gastronómica regional.",
                    "Navegación: Viaje por el Amazonas hacia la comunidad de los Boras (cultura y artesanía).",
                    "Arribo al Lodge: Almuerzo típico (Dieta Ayahuasquera).",
                    "Tarde: Tiempo de descanso y aclimatación al entorno selvático.",
                    "06:30 PM: Reunión con Mentora. Instrucciones detalladas de la dieta y definición de intenciones personales para el proceso.",
                    "07:30 PM: Cena y descanso.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 2",
                  title: "Preparación y Primera Ceremonia",
                  activities: [
                    "Mañana: Desayuno ayahuasquero y reunión de seguimiento con Mentora.",
                    "11:00 AM: Espacio de relax (hamacas y piscina) para calmar la mente.",
                    "01:30 PM: Almuerzo ligero (estricto de dieta).",
                    "06:00 PM: Baño con plantas medicinales (limpieza energética previa).",
                    "08:00 PM: 1ª Ceremonia de Ayahuasca. Presentación con el Chamán y confrontación inicial con el subconsciente.",
                    "12:30 AM: Fin de ceremonia y descanso profundo.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 3",
                  title: "Integración y Reconexión",
                  activities: [
                    "Mañana: Toma de cítrico (Limonada) al despertar y desayuno.",
                    "10:00 AM: Espacio Reflexivo: Tiempo para escribir, dibujar y descifrar las experiencias de la noche anterior junto a la Mentora.",
                    "01:30 PM: Almuerzo ayahuasquero y Descanso",
                    "Tiempo de relax: Observación del atardecer y delfines",
                    "07:30 PM: Cena y tiempo libre",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 4",
                  title: "Profundización y Cierre de Medicina",
                  activities: [
                    "Mañana: Desayuno y tiempo de meditación en hamacas o piscina.",
                    "01:30 PM: Almuerzo muy ligero (preparación para la ceremonia final).",
                    "06:00 PM: Preparación personal y silencio reflexivo.",
                    "08:00 PM: 2ª Ceremonia de Ayahuasca. Abordaje de temas profundos, sanación y recepción de guía espiritual.",
                    "12:30 AM: Fin de ceremonia y descanso.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 5",
                  title: "Ritual de Cierre y Retorno",
                  activities: [
                    "Mañana: Toma de cítricos y desayuno de cierre.",
                    "10:00 AM: Sesión Final de Integración: Reunión con Mentora para planificar cómo implementar los cambios en la vida cotidiana.",
                    "11:30 AM: Ritual de Agradecimiento: Pago a la tierra y despedida de los guías.",
                    "12:30 PM: Almuerzo de despedida.",
                    "02:00 PM: Salida hacia la ciudad de Iquitos.",
                    "05:30 PM: Arribo al Puerto Bellavista Nanay y traslado al hotel/aeropuerto.",
                  ],
                },
              ]
            : [
                {
                  type: "day-card",
                  day: "Day 1",
                  title: "Connection and Opening of Intentions",
                  activities: [
                    "Pickup: Transfer from airport/hotel to Bellavista Port – Nanay.",
                    "Tourist Circuit: Stop at Nanay Bridge and brief regional gastronomic stop.",
                    "Navigation: Trip on the Amazon to the Boras community (culture and crafts).",
                    "Arrival at Lodge: Typical lunch (Ayahuasca Diet).",
                    "Afternoon: Rest time and acclimatization to the jungle environment.",
                    "06:30 PM: Meeting with Mentor. Detailed diet instructions and definition of personal intentions for the process.",
                    "07:30 PM: Dinner and rest.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 2",
                  title: "Preparation and First Ceremony",
                  activities: [
                    "Morning: Ayahuasca breakfast and follow-up meeting with Mentor.",
                    "11:00 AM: Relaxation space (hammocks and pool) to calm the mind.",
                    "01:30 PM: Light lunch (strict diet).",
                    "06:00 PM: Bath with medicinal plants (prior energetic cleansing).",
                    "08:00 PM: 1st Ayahuasca Ceremony. Introduction with the Shaman and initial confrontation with the subconscious.",
                    "12:30 AM: End of ceremony and deep rest.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 3",
                  title: "Integration and Reconnection",
                  activities: [
                    "Morning: Citrus (Lemonade) upon waking and breakfast.",
                    "10:00 AM: Reflective Space: Time to write, draw and decipher the previous night's experiences with the Mentor.",
                    "01:30 PM: Ayahuasca lunch and Rest",
                    "Relaxation time: Sunset and dolphin watching",
                    "07:30 PM: Dinner and free time",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 4",
                  title: "Deepening and Medicine Closure",
                  activities: [
                    "Morning: Breakfast and meditation time in hammocks or pool.",
                    "01:30 PM: Very light lunch (preparation for final ceremony).",
                    "06:00 PM: Personal preparation and reflective silence.",
                    "08:00 PM: 2nd Ayahuasca Ceremony. Addressing deep topics, healing and receiving spiritual guidance.",
                    "12:30 AM: End of ceremony and rest.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 5",
                  title: "Closing Ritual and Return",
                  activities: [
                    "Morning: Citrus intake and closing breakfast.",
                    "10:00 AM: Final Integration Session: Meeting with Mentor to plan how to implement changes in daily life.",
                    "11:30 AM: Gratitude Ritual: Payment to the earth and farewell to the guides.",
                    "12:30 PM: Farewell lunch.",
                    "02:00 PM: Departure to Iquitos city.",
                    "05:30 PM: Arrival at Bellavista Nanay Port and transfer to hotel/airport.",
                  ],
                },
              ],
        importantNotes: {
          title: language === "es" ? "Notas importantes para el viajero" : "Important notes for the traveler",
          items:
            language === "es"
              ? [
                  "Intensidad: Al reducir los días, el proceso es más intenso. Se recomienda mantener un silencio reflexivo durante el tiempo libre.",
                  'Alimentación: Se respeta estrictamente la "Dieta Ayahuasquera" (sin sal, azúcar, carnes rojas ni grasas) para garantizar la seguridad durante las ceremonias.',
                ]
              : [
                  "Intensity: By reducing the days, the process is more intense. It is recommended to maintain reflective silence during free time.",
                  'Food: The "Ayahuasca Diet" is strictly respected (no salt, sugar, red meat or fats) to ensure safety during ceremonies.',
                ],
        },
        pricing: {
          title: language === "es" ? "Costo Total por personas(5D/4N)" : "Total Cost per person (5D/4N)",
          options: [
            { type: language === "es" ? "De 1 a 5 personas:" : "1 to 5 people:", price: "$1,200 USD" },
            { type: language === "es" ? "Más de 6 personas:" : "6+ people:", price: "$950 USD" },
            {
              type: language === "es" ? "Tours privado (1 persona):" : "Private tour (1 person):",
              price: "$2,300 USD",
            },
          ],
          note:
            language === "es"
              ? "Los costos pueden variar durante festividades locales como San Juan en junio, Fiesta de La Purísima en Diciembre. Reservar con más de 30 días puede generar descuentos de 'Early Bird'."
              : "Costs may vary during local festivals such as San Juan in June, Fiesta de La Purísima in December. Booking more than 30 days in advance may generate 'Early Bird' discounts.",
        },
        includes:
          language === "es"
            ? [
                "Logística Completa: Traslados aeropuerto/hotel, transporte terrestre y navegación privada por el Amazonas (incluye visita a los Boras).",
                "Alojamiento en la Selva: 4 noches en Eco-Lodge con acceso a piscina, áreas de descanso y senderos naturales.",
                "Alimentación de Dieta: Pensión completa con menú ayahuasquero estricto (orgánico, sin sal/azúcar) y bebidas frutales regionales.",
                "Medicina Ancestral:\n* 2 Ceremonias de Ayahuasca con un Chamán experto.\n* 1 Baño de plantas medicinales (limpieza energética).\n* Ritual de cierre (Pago a la Tierra).",
                "Mentoría y Psicología:\n* Sesiones de definición de intenciones.\n* Talleres diarios de integración (escritura/dibujo).\n* Acompañamiento personalizado para aplicar lo aprendido en la vida diaria.",
                "Actividades de Conexión: Caminatas por la naturaleza, meditación guiada y espacios de silencio reflexivo.",
              ]
            : [
                "Complete Logistics: Airport/hotel transfers, ground transportation and private navigation on the Amazon (includes visit to the Boras).",
                "Jungle Accommodation: 4 nights in Eco-Lodge with access to pool, rest areas and nature trails.",
                "Diet Food: Full board with strict ayahuasca menu (organic, no salt/sugar) and regional fruit drinks.",
                "Ancestral Medicine:\n* 2 Ayahuasca Ceremonies with an expert Shaman.\n* 1 Medicinal plant bath (energy cleansing).\n* Closing ritual (Payment to the Earth).",
                "Mentoring and Psychology:\n* Intention definition sessions.\n* Daily integration workshops (writing/drawing).\n* Personalized accompaniment to apply what you learned in daily life.",
                "Connection Activities: Nature walks, guided meditation and reflective silence spaces.",
              ],
      },
    },
    {
      id: 3,
      name: t("tours.3.name"),
      cardTitle: t("tours.3.cardTitle"),
      cardDescription: t("tours.3.cardDescription"),
      image: "/images/matses-warrior-tribe.jpeg",
      duration: t("tours.3.duration"),
      location: t("tours.3.location"),
      price: 2500,
      priceLabel: "$2,500 USD",
      priceUnit: "",
      rating: 5.0,
      badge: t("tours.badge.cultural"),
      description: t("tours.3.description"),
      whatsappText: "Tour Extremo Matsés",
      whatsappMessage: t("tours.3.whatsappMessage"),
      fullDetails: {
        title:
          language === "es"
            ? "Expedición Extrema: Convivencia con la Tribu Matsés"
            : "Extreme Expedition: Living with the Matsés Tribe",
        subtitle: language === "es" ? "Tour Cultural – Comunidades Nativas" : "Cultural Tour – Native Communities",
        duration: t("tours.3.duration"),
        description:
          language === "es"
            ? `Duración: 10 Días / 9 Noches\n\nDestination: Río Gálvez y Comunidad de San Mateo (Frontera Perú-Brasil)\n\nNivel de Aventura: Muy Alto (Intenso)\n\n✈️ Logística Importante antes de Iniciar\n\nVuelos: Operados por la Fuerza Aérea del Perú (FAP).\nFrecuencia: Únicamente los días martes y viernes.\nReserva: Se requiere alta anticipación debido a la disponibilidad limitada de espacios.`
            : `Duration: 10 Days / 9 Nights\n\nDestination: Gálvez River and San Mateo Community (Peru-Brazil Border)\n\nAdventure Level: Very High (Intense)\n\n✈️ Important Logistics Before Starting\n\nFlights: Operated by the Peruvian Air Force (FAP).\nFrequency: Only on Tuesdays and Fridays.\nReservation: High advance booking required due to limited space availability.`,
        introCards:
          language === "es"
            ? [
                {
                  type: "day-card",
                  content: `Los Matsés (también conocidos como Mayorunas) son uno de los pueblos más fascinantes y resilientes de la cuenca amazónica. Poseedores de conocimientos milenarios y ancestrales y Medicina de la Selva, son conocidos como los "Guardianes del Jaguar" por sus tradicionales tatuajes y adornos faciales que emulan los bigotes del felino. Habitantes de la selva profunda en la frontera entre Perú y Brasil.`,
                },
                {
                  type: "day-card",
                  content: `Conocidos históricamente como guerreros valientes y expertos rastreadores, mantienen viva una conexión espiritual única con el entorno. En esta expedición, conocerás de cerca su conexión espiritual con la naturaleza a través de rituales sagrados como el Kambó (el uso del veneno de la rana para fortalecer el cuerpo) y el uso del Nu-Nu (tabaco sagrado).`,
                },
                {
                  type: "day-card",
                  content: `Los Matsés te abren las puertas de su hogar en el remoto Río Gálvez para mostrarte la vida sin filtros: pesca con flecha, medicina ancestral y una sabiduría sobre la selva que no encontrarás en los libros. No son solo guías, son los verdaderos maestros de la supervivencia en la Amazonía virgen. Tras décadas de aislamiento voluntario, hoy comparten su territorio con viajeros responsables, ofreciendo una experiencia de convivencia pura.`,
                },
              ]
            : [
                {
                  type: "day-card",
                  content: `The Matsés (also known as Mayorunas) are one of the most fascinating and resilient peoples of the Amazon basin. Possessors of millenary and ancestral knowledge and Jungle Medicine, they are known as the "Guardians of the Jaguar" for their traditional tattoos and facial ornaments that emulate the feline's whiskers. Inhabitants of the deep jungle on the border between Peru and Brazil.`,
                },
                {
                  type: "day-card",
                  content: `Historically known as brave warriors and expert trackers, they keep alive a unique spiritual connection with the environment. In this expedition, you will learn firsthand about their spiritual connection with nature through sacred rituals such as Kambó (the use of frog venom to strengthen the body) and the use of Nu-Nu (sacred tobacco).`,
                },
                {
                  type: "day-card",
                  content: `The Matsés open the doors of their home in the remote Gálvez River to show you life without filters: arrow fishing, ancestral medicine and a wisdom about the jungle that you won't find in books. They are not just guides, they are the true masters of survival in the virgin Amazon. After decades of voluntary isolation, today they share their territory with responsible travelers, offering a pure coexistence experience.`,
                },
              ],
        itinerary:
          language === "es"
            ? [
                {
                  type: "day-card",
                  day: "Día 1",
                  title: "Vuelo Iquitos – Angamos",
                  activities: [
                    "Traslado Aéreo: Salida desde Iquitos hacia la localidad fronteriza de Angamos (vuelo de 30 a 45 min aprox.).",
                    "Llegada: Recepción y traslado al alojamiento local.",
                    "Exploración: Caminata de reconocimiento por el pueblo de Angamos para entender el contexto de la zona.",
                    "Pernocte: Angamos.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 2",
                  title: "Navegación por el Río Gálvez hacia San Mateo",
                  activities: [
                    "Mañana: Desayuno y preparación de suministros.",
                    "Navegación: Viaje fluvial de 7 horas aproximadamente por el Río Gálvez, internándonos en territorio Matsés.",
                    "Arribo: Llegada a la comunidad de San Mateo por la tarde.",
                    "Inmersión: Cena y primer encuentro cultural con los miembros de la comunidad.",
                    "Pernocte: Casa comunal Matsés.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Días 3 al 8",
                  title: "Expediciones Intensas y Convivencia Cultural",
                  activities: [
                    "Durante estos 6 días se realizan actividades de selva profunda lideradas por guías locales Matsés:",
                    "Exploración de Selva Virgen: Camping en plena selva virgen, para observar flora y fauna en estado puro (primates, aves exóticas y rastreo de mamíferos).",
                    "Vida Nocturna: Incursiones por el río y el bosque para avistar caimanes, tarántulas, ranas gigantes y fauna de hábitos nocturnos.",
                    "Rituales sagrados: como el Kambó (el uso del veneno de la rana para fortalecer el cuerpo) y el uso del Nu-Nu (tabaco sagrado).",
                    "Supervivencia y Pesca: Pesca de pirañas y otras especies utilizando métodos tradicionales como la vara y la flecha típica.",
                    "Camping Salvaje: Pernocte bajo las estrellas dentro de la selva para una experiencia de conexión total.",
                    "Ruta Matsés: Visitas y convivencia en pueblos aledaños como Gran Perú, Remo Yacu y Nuevo San Juan.",
                    "Intercambio Cultural: Aprendizaje sobre su cosmovisión, medicina ancestral, artesanía y modos de vida.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 9",
                  title: "Retorno a Angamos",
                  activities: [
                    "Mañana: Desayuno de despedida en la comunidad. Levantamiento de campamento.",
                    "Navegación: Retorno en bote a motor hacia el poblado de Angamos.",
                    "Tarde: Tiempo libre para descansar tras la expedición.",
                    "Pernocte: Angamos.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 10",
                  title: "Vuelo de Retorno a Iquitos",
                  activities: [
                    "Traslado Aéreo: Vuelo Angamos – Iquitos según horario de la FAP.",
                    "Arribo: Traslado al aeropuerto de Iquitos y/o a su hotel.",
                    "Fin de los servicios.",
                  ],
                },
              ]
            : [
                {
                  type: "day-card",
                  day: "Day 1",
                  title: "Flight Iquitos – Angamos",
                  activities: [
                    "Air Transfer: Departure from Iquitos to the border town of Angamos (flight of approximately 30 to 45 min).",
                    "Arrival: Reception and transfer to local accommodation.",
                    "Exploration: Reconnaissance walk through the town of Angamos to understand the context of the area.",
                    "Overnight: Angamos.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 2",
                  title: "Navigation on the Gálvez River to San Mateo",
                  activities: [
                    "Morning: Breakfast and supplies preparation.",
                    "Navigation: Approximately 7-hour river trip on the Gálvez River, entering Matsés territory.",
                    "Arrival: Arrival at the San Mateo community in the afternoon.",
                    "Immersion: Dinner and first cultural encounter with community members.",
                    "Overnight: Matsés communal house.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Days 3 to 8",
                  title: "Intense Expeditions and Cultural Coexistence",
                  activities: [
                    "During these 6 days, deep jungle activities are carried out led by local Matsés guides:",
                    "Virgin Jungle Exploration: Camping in the virgin jungle to observe flora and fauna in their pure state (primates, exotic birds and mammal tracking).",
                    "Night Life: Incursions through the river and forest to spot caimans, tarantulas, giant frogs and nocturnal wildlife.",
                    "Sacred rituals: such as Kambó (the use of frog venom to strengthen the body) and the use of Nu-Nu (sacred tobacco).",
                    "Survival and Fishing: Piranha and other species fishing using traditional methods such as the rod and typical arrow.",
                    "Wild Camping: Overnight under the stars in the jungle for a total connection experience.",
                    "Matsés Route: Visits and coexistence in neighboring villages such as Gran Perú, Remo Yacu and Nuevo San Juan.",
                    "Cultural Exchange: Learning about their worldview, ancestral medicine, crafts and ways of life.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 9",
                  title: "Return to Angamos",
                  activities: [
                    "Morning: Farewell breakfast in the community. Camp breakdown.",
                    "Navigation: Return by motorboat to the town of Angamos.",
                    "Afternoon: Free time to rest after the expedition.",
                    "Overnight: Angamos.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 10",
                  title: "Return Flight to Iquitos",
                  activities: [
                    "Air Transfer: Angamos – Iquitos flight according to FAP schedule.",
                    "Arrival: Transfer to Iquitos airport and/or your hotel.",
                    "End of services.",
                  ],
                },
              ],
        travelNotes: {
          type: "warning-card",
          title: language === "es" ? "Notas del Viaje" : "Travel Notes",
          content:
            language === "es"
              ? `Aviso:\n\nDebido a la naturaleza remota de la expedición y la dependencia de vuelos militares, el itinerario puede sufrir modificaciones por condiciones climáticas o cambios en los horarios de vuelo de la FAP.\nSe recomienda viajar con seguro y disposición a la aventura.`
              : `Notice:\n\nDue to the remote nature of the expedition and dependence on military flights, the itinerary may be modified due to weather conditions or changes in FAP flight schedules.\nIt is recommended to travel with insurance and readiness for adventure.`,
        },
        pricing: {
          title: language === "es" ? "Costo por persona" : "Cost per person",
          options: [
            { type: language === "es" ? "De 1 a 5 personas" : "1 to 5 people", price: "$2,500 USD" },
            { type: language === "es" ? "Más de 6 personas" : "6+ people", price: "$2,000 USD" },
            { type: language === "es" ? "Tour privado (1 persona)" : "Private tour (1 person)", price: "$4,300 USD" },
          ],
          note:
            language === "es"
              ? "Los costos pueden variar durante festividades locales como San Juan en junio, Fiesta de La Purísima en Diciembre. Reservar con más de 30 días puede generar descuentos de 'Early Bird'."
              : "Costs may vary during local festivals such as San Juan in June, Fiesta de La Purísima in December. Booking more than 30 days in advance may generate 'Early Bird' discounts.",
        },
        notIncluded:
          language === "es"
            ? [
                "Mochila tamaño estándar para viajes de 5 a 10 días (de 10 a 14 kilos)",
                "Ropa de secado rápido",
                "Botas de caucho",
                "Poncho de lluvia.",
                "Repelente DEET (dietiltoluamida)",
                "Bloqueador solar FPS 50",
                "Botiquín personal (con los medicamentos que toma y otros)",
                "Vacuna fiebre amarilla",
                "Purificador de agua.",
                "Linterna frontal",
                "Batería portátil o externa (Power Bank)",
                "Bolsas secas.",
              ]
            : [
                "Standard size backpack for 5 to 10 day trips (10 to 14 kilos)",
                "Quick-dry clothing",
                "Rubber boots",
                "Rain poncho.",
                "DEET repellent (diethyltoluamide)",
                "SPF 50 sunscreen",
                "Personal first aid kit (with medications you take and others)",
                "Yellow fever vaccine",
                "Water purifier.",
                "Headlamp",
                "Portable or external battery (Power Bank)",
                "Dry bags.",
              ],
        recommendations:
          language === "es"
            ? [
                "Mochila tamaño estándar para viajes de 5 a 10 días (de 10 a 14 kilos)",
                "Ropa de secado rápido",
                "Botas de caucho",
                "Poncho de lluvia",
                "Repelente DEET (dietiltoluamida)",
                "Protector solar FPS 50",
                "Botiquín personal (con los medicamentos que toma y otros)",
                "Vacuna fiebre amarilla",
                "Purificador de agua",
              ]
            : [
                "Standard size backpack for 5 to 10 day trips (10 to 14 kilos)",
                "Quick-dry clothing",
                "Rubber boots",
                "Rain poncho",
                "DEET repellent (diethyltoluamide)",
                "SPF 50 sunscreen",
                "Personal first aid kit (with medications you take and others)",
                "Yellow fever vaccine",
                "Water purifier",
              ],
      },
    },
    {
      id: 4,
      name: t("tours.4.name"),
      description: t("tours.4.description"),
      duration: t("tours.4.duration"),
      price: 2000,
      rating: 4.8,
      badge: t("tours.badge.premium"),
      type: language === "es" ? "Pesca Profesional" : "Professional Fishing",
      location: t("tours.4.location"),
      image: "/images/professional-fishing-amazon-jump.jpg",
      cardTitle: t("tours.4.cardTitle"),
      cardDescription: t("tours.4.cardDescription"),
      priceLabel: "$2,000 USD",
      priceUnit: "",
      whatsappText: "Pesca Premium Amazonía",
      whatsappMessage: t("tours.4.whatsappMessage"),
      fullDetails: {
        title:
          language === "es"
            ? "Expedición Premium Fishing – Los 42 Lagos de los Secoyas"
            : "Premium Fishing Expedition – The 42 Lakes of the Secoyas",
        subtitle:
          language === "es"
            ? "El 'Santo Grial' de la pesca – Frontera con el Ecuador"
            : "The 'Holy Grail' of fishing – Border with Ecuador",
        description:
          language === "es"
            ? "Tours diseñado exclusivamente para el pescador profesional y apasionado. Dejamos de lado lo convencional para enfocarnos en la biodiversidad del Río Napo y el sistema de los 42 lagos, un paraíso donde habitan los 'monstruos' de la Amazonía."
            : "Tours designed exclusively for the professional and passionate fisherman. We leave aside the conventional to focus on the biodiversity of the Napo River and the 42 lakes system, a paradise where the 'monsters' of the Amazon live.",
        infoBlock: {
          duration: language === "es" ? "Duración: 10 Días de inmersión total" : "Duration: 10 Days of total immersion",
          focus:
            language === "es"
              ? "Enfoque: Pesca deportiva y tradicional (Captura y liberación / Consumo local)"
              : "Focus: Sport and traditional fishing (Catch and release / Local consumption)",
          territory:
            language === "es"
              ? "Territorio: Cuenca alta del Río Napo y sistema lagunar Angusilla, vasta red de lagos, cochas (lagunas pequeñas) y canales naturales interconectados que forman parte de la cuenca del Río Angusilla, un afluente del alto Río Napo en la frontera de Perú con Ecuador."
              : "Territory: Upper Napo River basin and Angusilla lagoon system, vast network of lakes, cochas (small lagoons) and interconnected natural channels that form part of the Angusilla River basin, a tributary of the upper Napo River on the Peru-Ecuador border.",
        },
        itinerary:
          language === "es"
            ? [
                {
                  type: "day-card",
                  day: "Día 1",
                  title: "Iquitos – Santa Clotilde",
                  activities: [
                    "Viaje: Salida 6.00 am en bote rápido hasta el 1er punto: Santa Clotilde",
                    "Arribo aproximado a Santa Clotilde 6.00 pm",
                    "Cena y Pernocte en hospedaje",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 2",
                  title: "Santa Clotilde – Cabo Pantoja",
                  activities: [
                    "Desayuno",
                    "Viaje: Salida 6.00 am en bote rápido hasta el 2do punto: Cabo Pantoja",
                    "Arribo aproximado a Cabo Pantoja 6.00 pm",
                    "Cena y Pernocte en hospedaje",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 3",
                  title: "Cabo Pantoja – Santa Rosa (Comunidad de los Secoya)",
                  activities: [
                    "Desayuno",
                    "Viaje: Salida 7.00 am en bote rápido hasta el ultimo punto: Comunidad de los Secoya",
                    "Navegación: Nos adentramos en el territorio Secoya, un laberinto de espejos de agua negra.",
                    "Llegada e instalación de campamento",
                    "Almuerzo",
                    "Preparación de las cañas de pescar",
                    "Tarde de 3.30 pm a 6.30 pm: 1ra salida de Pesca",
                    "Cena y pernocte",
                  ],
                },
                {
                  type: "day-card",
                  day: "Días 4, 5, 6, 7",
                  title: "En el 'Santo Grial' de la pesca",
                  activities: [
                    "Días dedicados a explorar los lagos más remotos guiados por expertos Guías Secoyas.",
                    "Horarios de pesca: De 5.00 am a 10.00 am y De 3.30 pm a 6.30 pm",
                    "Estilo: Alternancia entre pesca con caña moderna y la técnica Secoya de flecha y arco.",
                    "Especies:",
                    "Tucunaré (Peacock Bass), es el depredador más explosivo de la selva, famoso por su fuerza brutal y sus colores vibrantes con un 'ojo' en la cola para confundir a sus presas. Es la especie trofeo por excelencia, capaz de romper líneas y señuelos con un solo ataque en la superficie del agua.",
                    "Doncella, uno de los bagres más hermosos y valorados del Amazonas, reconocible por su piel lisa con elegantes rayas oscuras y su carne blanca de excelente sabor. Es un luchador de fondo muy potente que prefiere las zonas de corrientes y pozos profundos, siendo un reto técnico fascinante para el pescador.",
                    "Paiche (Arapaima gigas), el Gigante del Amazonas, el pez de escamas más grande del mundo.",
                    "Arahuana, conocida como el 'pez mono', es famosa por su increíble capacidad de saltar fuera del agua para cazar insectos y pequeñas aves de las ramas",
                    "Otras especies de peces.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 8",
                  title: "Torneo de Despedida – Salida de Santa Rosa a Cabo Pantoja",
                  activities: [
                    "Desayuno",
                    "Mañana: Última jornada de pesca intensiva en el lago favorito del grupo. (De 5.00 am a 11.00 am)",
                    "Medio día: Compartiremos la pesca del día en una gran parrillada amazónica (Patarashca) con la comunidad Secoya.",
                    "Despedida de la Comunidad de los Secoyas",
                    "Tarde 4.00 pm Retorno de Santa Rosa a Cabo Pantoja",
                    "Cena y pernocte en Cabo Pantoja",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 9",
                  title: "Retorno de Cabo Pantoja – Santa Clotilde",
                  activities: [
                    "Desayuno",
                    "6.00 am Navegación de regreso hacia Santa Clotilde",
                    "Cena y pernocte en Santa Clotilde",
                  ],
                },
                {
                  type: "day-card",
                  day: "Día 10",
                  title: "Retorno de Santa Clotilde - Iquitos",
                  activities: [
                    "Desayuno",
                    "6.00 am Navegación de regreso hacia Iquitos",
                    "Llegada y traslados a Hotel",
                    "Fin de nuestros servicios",
                  ],
                },
              ]
            : [
                {
                  type: "day-card",
                  day: "Day 1",
                  title: "Iquitos – Santa Clotilde",
                  activities: [
                    "Travel: Departure 6:00 am by speedboat to 1st point: Santa Clotilde",
                    "Approximate arrival at Santa Clotilde 6:00 pm",
                    "Dinner and overnight at lodging",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 2",
                  title: "Santa Clotilde – Cabo Pantoja",
                  activities: [
                    "Breakfast",
                    "Travel: Departure 6:00 am by speedboat to 2nd point: Cabo Pantoja",
                    "Approximate arrival at Cabo Pantoja 6:00 pm",
                    "Dinner and overnight at lodging",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 3",
                  title: "Cabo Pantoja – Santa Rosa (Secoya Community)",
                  activities: [
                    "Breakfast",
                    "Travel: Departure 7:00 am by speedboat to last point: Secoya Community",
                    "Navigation: We enter Secoya territory, a labyrinth of black water mirrors.",
                    "Arrival and camp setup",
                    "Lunch",
                    "Preparation of fishing rods",
                    "Afternoon from 3:30 pm to 6:30 pm: 1st Fishing outing",
                    "Dinner and overnight",
                  ],
                },
                {
                  type: "day-card",
                  day: "Days 4, 5, 6, 7",
                  title: "In the 'Holy Grail' of fishing",
                  activities: [
                    "Days dedicated to exploring the most remote lakes guided by expert Secoya Guides.",
                    "Fishing schedules: From 5:00 am to 10:00 am and From 3:30 pm to 6:30 pm",
                    "Style: Alternation between modern rod fishing and Secoya arrow and bow technique.",
                    "Species:",
                    "Tucunaré (Peacock Bass), is the most explosive predator of the jungle, famous for its brutal strength and vibrant colors with an 'eye' on the tail to confuse its prey. It is the trophy species par excellence, capable of breaking lines and lures with a single attack on the water surface.",
                    "Doncella, one of the most beautiful and valued catfish of the Amazon, recognizable by its smooth skin with elegant dark stripes and its white meat of excellent flavor. It is a very powerful bottom fighter that prefers current areas and deep pools, being a fascinating technical challenge for the fisherman.",
                    "Paiche (Arapaima gigas), the Giant of the Amazon, the largest scaled fish in the world.",
                    "Arahuana, known as the 'monkey fish', is famous for its incredible ability to jump out of the water to hunt insects and small birds from branches",
                    "Other fish species.",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 8",
                  title: "Farewell Tournament – Departure from Santa Rosa to Cabo Pantoja",
                  activities: [
                    "Breakfast",
                    "Morning: Last intensive fishing day at the group's favorite lake. (From 5:00 am to 11:00 am)",
                    "Midday: We will share the day's catch in a great Amazonian barbecue (Patarashca) with the Secoya community.",
                    "Farewell to the Secoya Community",
                    "Afternoon 4:00 pm Return from Santa Rosa to Cabo Pantoja",
                    "Dinner and overnight in Cabo Pantoja",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 9",
                  title: "Return from Cabo Pantoja – Santa Clotilde",
                  activities: [
                    "Breakfast",
                    "6:00 am Navigation back to Santa Clotilde",
                    "Dinner and overnight in Santa Clotilde",
                  ],
                },
                {
                  type: "day-card",
                  day: "Day 10",
                  title: "Return from Santa Clotilde - Iquitos",
                  activities: [
                    "Breakfast",
                    "6:00 am Navigation back to Iquitos",
                    "Arrival and transfers to Hotel",
                    "End of our services",
                  ],
                },
              ],
        commitmentCard: {
          title: language === "es" ? "Compromiso con la Tribu Secoya" : "Commitment to the Secoya Tribe",
          content:
            language === "es"
              ? "Esta expedición respeta las zonas de veda y las reglas de la comunidad. Los guías Secoyas te enseñarán a leer el agua, los sonidos del río y el comportamiento de los peces, una sabiduría que ningún sonar de pesca puede superar."
              : "This expedition respects closed seasons and community rules. Secoya guides will teach you to read the water, river sounds and fish behavior, a wisdom that no fishing sonar can surpass.",
        },
        pricing: {
          title: language === "es" ? "Costo Total por persona (10D/9N)" : "Total Cost per person (10D/9N)",
          options: [
            { type: language === "es" ? "De 1 a 5 personas" : "1 to 5 people", price: "$2,500 USD" },
            { type: language === "es" ? "Más de 6 personas" : "6+ people", price: "$2,100 USD" },
            { type: language === "es" ? "Tours privado (1 persona)" : "Private tour (1 person)", price: "$5,200 USD" },
          ],
          note:
            language === "es"
              ? "Los costos pueden variar durante festividades locales como San Juan en junio, Fiesta de La Purísima en Diciembre. Reservar con más de 30 días puede generar descuentos de 'Early Bird'."
              : "Costs may vary during local festivals such as San Juan in June, Fiesta de La Purísima in December. Booking more than 30 days in advance may generate 'Early Bird' discounts.",
        },
        includes:
          language === "es"
            ? [
                "Transporte: Bote rápido exclusivo ida y vuelta (Iquitos - Pantoja - Santa Rosa).",
                "Alimentación: Menú diseñado por Chef (Desayuno, Almuerzo, Cena y Snacks).",
                "Bar Abierto: Agua mineral, gaseosas variadas y cervezas (normalmente calculadas en 3-4 por persona al día, o según acuerdo previo).",
                "Campamento VIP: Colchones inflables o catres, carpas de alta montaña y áreas de comedor con sombra.",
                "Expertos: 1 Chef, 1 Ayudante, 1 Motorista, 1 Guía Líder y 2 Guías Secoyas.",
              ]
            : [
                "Transportation: Exclusive round-trip speedboat (Iquitos - Pantoja - Santa Rosa).",
                "Food: Menu designed by Chef (Breakfast, Lunch, Dinner and Snacks).",
                "Open Bar: Mineral water, assorted soft drinks and beers (normally calculated at 3-4 per person per day, or as previously agreed).",
                "VIP Camp: Inflatable mattresses or cots, high mountain tents and shaded dining areas.",
                "Experts: 1 Chef, 1 Assistant, 1 Motorist, 1 Lead Guide and 2 Secoya Guides.",
              ],
        notIncluded:
          language === "es"
            ? [
                "Equipo de pesca (cañas, carretes, señuelos).",
                "Seguro de viaje personal.",
                "Gastos en Iquitos.",
                "Hotel en Iquitos",
                "Pasajeros aéreos a Iquitos",
              ]
            : [
                "Fishing equipment (rods, reels, lures).",
                "Personal travel insurance.",
                "Expenses in Iquitos.",
                "Hotel in Iquitos",
                "Air passengers to Iquitos",
              ],
      },
    },
  ]

  return tours
}

export default function ToursPage() {
  const { t, language } = useLanguage()
  const tours = useTranslatedTours()
  const [selectedTour, setSelectedTour] = useState<(typeof tours)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const heroImages = [
    "/extreme-adventure-amazon-hero.jpg",
    "/deep-amazon-rainforest-expedition.jpg",
    "/amazon-pink-dolphins-wildlife.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const openTourDetails = (tour: (typeof tours)[0]) => {
    setSelectedTour(tour)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">{t("tours.hero.title")}</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">{t("tours.hero.subtitle")}</p>
        </div>
      </section>

      {/* Tours Grid */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.cardTitle}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{tour.badge}</Badge>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 line-clamp-1">{tour.cardTitle}</h3>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{tour.cardDescription}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 mr-2" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2" />
                    {tour.location}
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                    ))}
                    <span className="text-sm font-medium ml-2">{tour.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-sm text-muted-foreground">{t("tours.card.from")}</span>
                    <p className="text-2xl font-bold text-primary">{tour.priceLabel}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={() => openTourDetails(tour)}>
                    {t("tours.card.viewDetails")}
                  </Button>
                  <Button size="sm" asChild>
                    <a
                      href={`https://wa.me/51921480877?text=${encodeURIComponent(tour.whatsappMessage || `Hola, quiero información sobre el tour ${tour.whatsappText}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("tours.card.whatsapp")}
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* CTA Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("tours.cta.title")}</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">{t("tours.cta.subtitle")}</p>
          <Button size="lg" asChild>
            <a
              href={`https://wa.me/51921480877?text=${encodeURIComponent(language === "es" ? "Hola, necesito ayuda para elegir un tour" : "Hello, I need help choosing a tour")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("tours.cta.button")}
            </a>
          </Button>
        </div>
      </section>

      {selectedTour && (
        <TourDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} tour={selectedTour} />
      )}
    </div>
  )
}
