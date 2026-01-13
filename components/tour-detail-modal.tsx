"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TourDetailModalProps {
  isOpen: boolean
  onClose: () => void
  tour: {
    id?: number
    name: string
    description: string
    duration: string
    price: number
    location: string
    image: string
    popupText?: string
    fullDetails?: {
      title?: string
      subtitle?: string
      duration?: string
      description?: string
      infoBlock?: {
        duration: string
        focus: string
        territory: string
      }
      itinerary?: Array<{ day: string; title?: string; activities: string[] }>
      travelNotes?: {
        title: string
        content: string
      }
      pricing?: {
        title?: string
        options?: Array<{ type: string; price: string }>
        note?: string
      }
      includes?: string[] | Array<{ title: string; items: string[] }>
      notIncluded?: string[]
      recommendations?: string[] | Array<{ category: string; items: string[] }> | { title: string; items: string[] }
      notes?: string[]
      schedule?: string
      specialNote?: string
      importantNotes?: string[] | { title: string; items: string[] }
      importantNotesTitle?: string
      expertTip?: string
      introCards?: Array<{ content: string }>
      commitmentCard?: {
        title: string
        content: string
      }
      closingMessage?: string
      packingList?: {
        title: string
        intro: string
        categories: Array<{ title: string; items: string[] }>
      }
      selvaVivaRecommendation?: string | { title: string; content: string }
      clientImportantNotes?: {
        title: string
        notes: string[]
      }
      whatIsNotIncluded?: {
        title: string
        items: string[]
      }
      includesInfo?: {
        title: string
        subtitle: string
        sections: Array<{
          icon: string
          title: string
          items: string[]
        }>
      }
      species?: Array<{
        name: string
        description: string
      }>
      activityCards?: Array<{ title: string; content: string }>
    }
  }
}

function parseBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const boldText = part.slice(2, -2)
      return (
        <strong key={index} className="font-bold">
          {boldText}
        </strong>
      )
    }
    return part
  })
}

function parsePopupText(text: string) {
  const lines = text.split("\n")
  const sections: Array<{
    type: "title" | "heading" | "label" | "paragraph" | "list" | "day-header"
    content: string
    items?: string[]
  }> = []
  let currentSection: {
    type: "title" | "heading" | "label" | "paragraph" | "list" | "day-header"
    content: string
    items?: string[]
  } | null = null

  lines.forEach((line) => {
    const trimmed = line.trim()
    if (!trimmed) {
      if (currentSection) {
        sections.push(currentSection)
        currentSection = null
      }
      return
    }

    const isTitle = /^🌿\s*Programa de Sanación/.test(trimmed)

    // Check for all section headings including those with emojis and questions
    const isSectionHeading =
      /^🌿\s*¿Por qué es Sanación\?/.test(trimmed) ||
      /^🔥\s*La Necesidad de una Mentora/.test(trimmed) ||
      /^💡\s*Notas Importantes/.test(trimmed) ||
      /^¿Qué incluye\?/.test(trimmed) ||
      trimmed === "Itinerario" ||
      trimmed === "Descripción" ||
      trimmed === "Logística Importante (Antes de Iniciar)" ||
      trimmed.startsWith("⚠️ Logística") ||
      trimmed === "Incluye" ||
      trimmed === "✅ Incluye" ||
      trimmed === "No Incluye" ||
      trimmed === "❌ No Incluye" ||
      trimmed === "Recomendaciones y Equipo"

    // Check if it's a day header (DÍA in uppercase or Día)
    const isDayHeader = /^DÍA \d+:/.test(trimmed) || /^Día \d+:/.test(trimmed) || /^Días \d+ al \d+/.test(trimmed)

    // Check if it's a label (with colon or emoji prefix)
    const isLabel =
      /^(📍|⏱|⚠️)\s*[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+:/.test(trimmed) ||
      /^(Destino|Duración|Nivel de Aventura|Nivel|Intensidad|Alimentación|A nivel|Recojo|Circuito|Navegación|Arribo|Tarde|Mañana):/.test(
        trimmed,
      )

    // Check if it's a list item or time-based activity
    const isListItem = /^[•-]/.test(trimmed) || /^\d{2}:\d{2}\s*(AM|PM):/.test(trimmed)

    if (isTitle) {
      if (currentSection) sections.push(currentSection)
      currentSection = { type: "title", content: trimmed }
    } else if (isSectionHeading) {
      if (currentSection) sections.push(currentSection)
      currentSection = { type: "heading", content: trimmed }
    } else if (isDayHeader) {
      if (currentSection) sections.push(currentSection)
      currentSection = { type: "day-header", content: trimmed }
    } else if (isLabel) {
      if (currentSection) sections.push(currentSection)
      currentSection = { type: "label", content: trimmed }
    } else if (isListItem) {
      const itemText = trimmed.replace(/^[•-]\s*/, "")
      if (currentSection && currentSection.type === "list") {
        currentSection.items?.push(itemText)
      } else {
        if (currentSection) sections.push(currentSection)
        currentSection = { type: "list", content: "", items: [itemText] }
      }
    } else {
      // Regular text - append to current section or create new paragraph
      if (currentSection && (currentSection.type === "paragraph" || currentSection.type === "label")) {
        currentSection.content += " " + trimmed
      } else {
        if (currentSection) sections.push(currentSection)
        currentSection = { type: "paragraph", content: trimmed }
      }
    }
  })

  if (currentSection) sections.push(currentSection)
  return sections
}

export function TourDetailModal({ isOpen, onClose, tour }: TourDetailModalProps) {
  if (!isOpen) return null

  const hasPopupText = tour.popupText && tour.popupText.trim().length > 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative bg-background rounded-lg shadow-xl max-w-5xl w-full max-h-[96vh] overflow-hidden">
        {/* Fixed Header */}
        <div className="sticky top-0 bg-background border-b px-4 sm:px-6 py-3 sm:py-4 flex items-start justify-between z-10">
          <div className="flex-1 pr-2 sm:pr-4">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight text-balance">
              {tour.fullDetails?.title || tour.name}
            </h2>
            {tour.fullDetails?.subtitle && (
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">{tour.fullDetails.subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 p-1 hover:bg-muted rounded-full"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {hasPopupText ? (
          <div className="max-h-[calc(96vh-140px)] sm:max-h-[calc(91vh-160px)] overflow-y-auto">
            {/* Hero Image */}
            <div className="w-full">
              <img
                src={tour.image || "/placeholder.svg"}
                alt={tour.name}
                className="w-full h-48 sm:h-64 md:h-80 object-cover"
              />
            </div>

            <div className="px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
              {parsePopupText(tour.popupText).map((section, index) => {
                if (section.type === "title") {
                  return (
                    <h2 key={index} className="text-xl sm:text-2xl font-bold text-primary">
                      {parseBoldText(section.content)}
                    </h2>
                  )
                } else if (section.type === "heading") {
                  return (
                    <h3 key={index} className="text-lg sm:text-xl font-bold mt-6 sm:mt-8 first:mt-4 text-[#1a3d2e]">
                      {parseBoldText(section.content)}
                    </h3>
                  )
                } else if (section.type === "day-header") {
                  return (
                    <h4 key={index} className="text-base sm:text-lg font-bold mt-4 sm:mt-6 first:mt-0 text-primary">
                      {parseBoldText(section.content)}
                    </h4>
                  )
                } else if (section.type === "label") {
                  return (
                    <p key={index} className="text-xs sm:text-sm leading-relaxed">
                      {parseBoldText(section.content)}
                    </p>
                  )
                } else if (section.type === "list" && section.items) {
                  return (
                    <ul key={index} className="space-y-1.5 sm:space-y-2 ml-3 sm:ml-4">
                      {section.items.map((item, i) => (
                        <li key={i} className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          • {parseBoldText(item)}
                        </li>
                      ))}
                    </ul>
                  )
                } else {
                  return (
                    <p key={index} className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {parseBoldText(section.content)}
                    </p>
                  )
                }
              })}

              {tour.fullDetails?.pricing &&
                tour.fullDetails.pricing.options &&
                tour.fullDetails.pricing.options.length > 0 && (
                  <div className="mt-6 sm:mt-8">
                    <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-[#1a3d2e]">
                      {tour.fullDetails.pricing.title || "Costo por Persona"}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                      {tour.fullDetails.pricing.options.map((option, idx) => (
                        <div
                          key={idx}
                          className="bg-primary/5 border-2 border-primary/20 rounded-lg p-3 sm:p-4 text-center"
                        >
                          <div className="text-xs sm:text-sm font-semibold mb-1 sm:mb-2 text-muted-foreground">
                            {parseBoldText(option.type)}
                          </div>
                          <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">{option.price}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {tour.fullDetails?.includes && tour.fullDetails.includes.length > 0 && (
                <div className="mt-6 sm:mt-8">
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                    {tour.id === 4 ? "Resumen del Paquete Premium" : "¿Qué incluye este precio?"}
                  </h3>
                  {/* Check if includes is an array of objects (categorized) or strings (flat list) */}
                  {typeof tour.fullDetails.includes[0] === "object" && "title" in tour.fullDetails.includes[0] ? (
                    <div className="grid gap-4 sm:gap-6">
                      {(tour.fullDetails.includes as Array<{ title: string; items: string[] }>).map(
                        (category, index) => (
                          <div key={index} className="border border-border rounded-lg p-4 sm:p-6 bg-card">
                            <h4 className="font-semibold text-base sm:text-lg mb-3 text-foreground">
                              {category.title}
                            </h4>
                            <ul className="space-y-2">
                              {category.items.map((item, itemIndex) => (
                                <li
                                  key={itemIndex}
                                  className="text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-2"
                                >
                                  <span className="text-primary mt-1">•</span>
                                  <span>{parseBoldText(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ),
                      )}
                    </div>
                  ) : (
                    // Fallback for flat list format
                    <ul className="space-y-2 sm:space-y-3">
                      {(tour.fullDetails.includes as string[]).map((item, index) => (
                        <li key={index} className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          • {parseBoldText(item)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6 sm:space-y-8 max-h-[calc(96vh-140px)] sm:max-h-[calc(91vh-160px)]">
            {/* Hero Image */}
            <div className="rounded-lg overflow-hidden">
              <img
                src={tour.image || "/placeholder.svg"}
                alt={tour.name}
                className="w-full h-48 sm:h-56 md:h-64 object-cover"
              />
            </div>

            {tour.fullDetails?.description && (
              <div className="prose prose-sm max-w-none whitespace-pre-line text-sm sm:text-base font-medium">
                {parseBoldText(tour.fullDetails.description)}
              </div>
            )}

            {/* Intro Cards */}
            {tour.fullDetails?.introCards && tour.fullDetails.introCards.length > 0 && (
              <div className="space-y-4 sm:space-y-5">
                {tour.fullDetails.introCards.map((card, index) => (
                  <div key={index} className="bg-primary/5 border-l-4 border-primary p-4 sm:p-6 rounded-r-lg">
                    <p className="text-muted-foreground leading-relaxed text-base">{parseBoldText(card.content)}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Info Block */}
            {tour.fullDetails?.infoBlock && (
              <div className="bg-primary/5 border-l-4 border-primary p-4 sm:p-6 rounded-r-lg space-y-3">
                <div>
                  <p className="text-base font-semibold text-primary leading-relaxed">
                    {parseBoldText(tour.fullDetails.infoBlock.duration)}
                  </p>
                </div>
                <div>
                  <p className="text-base font-semibold text-primary leading-relaxed">
                    {parseBoldText(tour.fullDetails.infoBlock.focus)}
                  </p>
                </div>
                <div>
                  <p className="text-base font-semibold text-primary leading-relaxed">
                    {parseBoldText(tour.fullDetails.infoBlock.territory)}
                  </p>
                </div>
              </div>
            )}

            {/* Itinerary */}
            {tour.fullDetails?.itinerary && tour.fullDetails.itinerary.length > 0 && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  {tour.id === 1 || tour.id === 3 || tour.id === 6 || tour.id === 7
                    ? "Itinerario Detallado"
                    : "Itinerario de Tours de Pesca - Río Napo"}
                </h3>
                <div className="space-y-4 sm:space-y-6">
                  {tour.fullDetails.itinerary.map((day, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4 sm:pl-6 py-2">
                      <div className="font-bold text-base sm:text-lg mb-2 sm:mb-3">
                        {parseBoldText(`${day.day}: ${day.title || ""}`)}
                      </div>
                      <ul className="space-y-1.5 sm:space-y-2 text-base">
                        {day.activities.map((activity, i) => (
                          <li key={i} className="text-muted-foreground leading-relaxed text-base">
                            • {parseBoldText(activity)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Travel Notes */}
            {tour.fullDetails?.travelNotes && (
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 sm:p-6 rounded">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-amber-900">
                  {tour.fullDetails.travelNotes.title || "Notas del Viaje"}
                </h3>
                <div className="prose prose-sm max-w-none whitespace-pre-line text-amber-900 leading-relaxed font-semibold leading-7 text-base">
                  {parseBoldText(tour.fullDetails.travelNotes.content)}
                </div>
              </div>
            )}

            {/* Recommendations Card */}
            {tour.fullDetails?.recommendations &&
              typeof tour.fullDetails.recommendations === "object" &&
              "title" in tour.fullDetails.recommendations && (
                <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-amber-900">
                    {(tour.fullDetails.recommendations as { title: string; items: string[] }).title}
                  </h3>
                  <ul className="space-y-2 sm:space-y-3">
                    {(tour.fullDetails.recommendations as { title: string; items: string[] }).items.map(
                      (item, index) => (
                        <li key={index} className="text-sm sm:text-base text-amber-900 leading-relaxed">
                          • {parseBoldText(item)}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              )}

            {/* Commitment Card Section */}
            {tour.fullDetails?.commitmentCard && (
              <div className="mt-6 sm:mt-8 rounded-lg border-2 border-green-500/30 bg-green-50/50 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-green-800">
                  {tour.fullDetails.commitmentCard.title}
                </h3>
                <p className="text-sm sm:text-base text-green-900/80 leading-relaxed">
                  {parseBoldText(tour.fullDetails.commitmentCard.content)}
                </p>
              </div>
            )}

            {/* Important Notes for Traveler Card (Ayahuasca tour) */}
            {tour.fullDetails?.importantNotes &&
              typeof tour.fullDetails.importantNotes === "object" &&
              "title" in tour.fullDetails.importantNotes && (
                <div className="mt-6 sm:mt-8 rounded-lg border-2 border-amber-400/60 bg-amber-50 p-4 sm:p-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 text-amber-900">
                    {tour.fullDetails.importantNotes.title}
                  </h3>
                  <ul className="space-y-3">
                    {tour.fullDetails.importantNotes.items.map((item, index) => (
                      <li
                        key={index}
                        className="text-sm sm:text-base text-amber-900/80 leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-amber-900 mt-1">•</span>
                        <span>{parseBoldText(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Pricing Section */}
            {tour.fullDetails?.pricing && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  {tour.fullDetails.pricing.title || "Costos"}
                </h3>

                {tour.fullDetails.pricing.options && tour.fullDetails.pricing.options.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                    {tour.fullDetails.pricing.options.map((option, index) => (
                      <div
                        key={index}
                        className="bg-primary/5 border-2 border-primary/20 rounded-lg p-3 sm:p-4 text-center"
                      >
                        <div className="text-xs sm:text-sm font-semibold mb-1 sm:mb-2 text-muted-foreground">
                          {parseBoldText(option.type)}
                        </div>
                        <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">{option.price}</div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {tour.fullDetails.pricing.note && (
                  <div className="mt-6 bg-amber-50 border-2 border-amber-400/60 rounded-lg p-4 sm:p-6">
                    <h4 className="text-lg font-bold mb-3 text-amber-900">Importante</h4>
                    <p className="text-sm sm:text-base text-amber-900/80 leading-relaxed">
                      {tour.fullDetails.pricing.note}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Includes Info Section */}
            {tour.fullDetails?.includesInfo && (
              <div className="mt-6 sm:mt-8 rounded-lg border-2 border-primary/30 bg-primary/5 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-primary text-center">
                  {tour.fullDetails.includesInfo.title}
                </h3>
                <p className="text-sm sm:text-base text-center text-muted-foreground mb-6">
                  {tour.fullDetails.includesInfo.subtitle}
                </p>
                <div className="space-y-6">
                  {tour.fullDetails.includesInfo.sections.map((section, index) => (
                    <div key={index} className="bg-background rounded-lg border border-border p-4 sm:p-5">
                      <h4 className="font-bold text-base sm:text-lg mb-3 flex items-center gap-2">
                        <span className="text-2xl">{section.icon}</span>
                        <span>{section.title}</span>
                      </h4>
                      <ul className="space-y-2">
                        {section.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-primary mt-1">•</span>
                            <span>{parseBoldText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Includes Section */}
            {tour.fullDetails?.includes && tour.fullDetails.includes.length > 0 && (
              <div className="mt-6 sm:mt-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  {tour.id === 4 ? "Resumen del Paquete Premium" : "¿Qué incluye este precio?"}
                </h3>
                {/* Check if includes is an array of objects (categorized) or strings (flat list) */}
                {typeof tour.fullDetails.includes[0] === "object" && "title" in tour.fullDetails.includes[0] ? (
                  <div className="grid gap-4 sm:gap-6">
                    {(tour.fullDetails.includes as Array<{ title: string; items: string[] }>).map((category, index) => (
                      <div key={index} className="border border-border rounded-lg p-4 sm:p-6 bg-card">
                        <h4 className="font-semibold text-base sm:text-lg mb-3 text-foreground">{category.title}</h4>
                        <ul className="space-y-2">
                          {category.items.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-2"
                            >
                              <span className="text-primary mt-1">•</span>
                              <span>{parseBoldText(item)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  // Fallback for flat list format
                  <ul className="space-y-2 sm:space-y-3">
                    {(tour.fullDetails.includes as string[]).map((item, index) => (
                      <li key={index} className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        • {parseBoldText(item)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Not Included */}
            {tour.fullDetails?.notIncluded && tour.fullDetails.notIncluded.length > 0 && (
              <div className="mt-6 sm:mt-8 rounded-lg border border-border bg-muted/30 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  {tour.id === 3
                    ? "Recomendaciones y Equipo - Tour Matsés"
                    : tour.id === 7
                      ? "¿Que incluye este precio?"
                      : "No incluye"}
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {tour.fullDetails.notIncluded.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-destructive mt-1">•</span>
                      <span>{parseBoldText(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* What is Not Included Section */}
            {tour.fullDetails?.whatIsNotIncluded && (
              <div className="mt-6 sm:mt-8 rounded-lg border border-destructive/30 bg-destructive/5 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-destructive">
                  {tour.fullDetails.whatIsNotIncluded.title}
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {tour.fullDetails.whatIsNotIncluded.items.map((item, index) => (
                    <li key={index} className="text-sm sm:text-base text-destructive/80 leading-relaxed">
                      • {parseBoldText(item)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Selva Viva Recommendation */}
            {tour.fullDetails?.selvaVivaRecommendation && (
              <div className="mt-6 sm:mt-8 rounded-lg border border-primary/30 bg-primary/5 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-primary">
                  {typeof tour.fullDetails.selvaVivaRecommendation === "string"
                    ? "Recomendación para Selva Viva"
                    : tour.fullDetails.selvaVivaRecommendation.title || "Recomendación para Selva Viva"}
                </h3>
                <p className="text-sm sm:text-base text-foreground leading-relaxed">
                  {typeof tour.fullDetails.selvaVivaRecommendation === "string"
                    ? parseBoldText(tour.fullDetails.selvaVivaRecommendation)
                    : parseBoldText(tour.fullDetails.selvaVivaRecommendation.content)}
                </p>
              </div>
            )}

            {/* Client Important Notes Section */}
            {tour.fullDetails?.clientImportantNotes && (
              <div className="mt-6 sm:mt-8 rounded-lg border border-destructive/30 bg-destructive/5 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-destructive">
                  {tour.fullDetails.clientImportantNotes.title}
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {tour.fullDetails.clientImportantNotes.notes.map((note, index) => (
                    <li key={index} className="text-sm sm:text-base text-destructive/80 leading-relaxed">
                      • {parseBoldText(note)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Packing List Section */}
            {tour.fullDetails?.packingList && (
              <div className="mt-6 sm:mt-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  {tour.fullDetails.packingList.title || "¿Qué traer a tu Expedición Amazónica?"}
                </h3>
                {tour.fullDetails.packingList.intro && (
                  <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-lg">
                    {tour.fullDetails.packingList.intro}
                  </p>
                )}
                <div className="grid gap-4 sm:gap-6">
                  {tour.fullDetails.packingList.categories.map((category, index) => (
                    <div key={index} className="border border-border rounded-lg p-4 sm:p-6 bg-card">
                      <h4 className="font-semibold text-base sm:text-lg mb-3 text-foreground">{category.title}</h4>
                      <ul className="space-y-2 text-base">
                        {category.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-primary mt-1">•</span>
                            <span className="text-base">{parseBoldText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Expert Tip Block */}
            {tour.fullDetails?.expertTip && (
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 p-6 sm:p-8 rounded-lg mt-6 sm:mt-8 text-center border border-amber-200 dark:border-amber-700">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-amber-900 dark:text-amber-100">
                  Tip de Experto
                </h3>
                <p className="text-sm sm:text-base text-amber-800 dark:text-amber-200 leading-relaxed italic">
                  {parseBoldText(tour.fullDetails.expertTip)}
                </p>
              </div>
            )}

            {/* Closing Message Block */}
            {tour.fullDetails?.closingMessage && (
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-6 sm:p-8 rounded-lg mt-6 sm:mt-8 text-center border border-primary/20">
                <p className="text-base sm:text-lg text-foreground leading-relaxed font-medium">
                  {parseBoldText(tour.fullDetails.closingMessage)}
                </p>
              </div>
            )}

            {/* Schedule Block */}
            {tour.fullDetails?.schedule && (
              <div className="mt-6 sm:mt-8">
                <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Horario</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {parseBoldText(tour.fullDetails.schedule)}
                </p>
              </div>
            )}

            {/* Species Section */}
            {tour.fullDetails?.species && tour.fullDetails.species.length > 0 && (
              <div className="mt-6 sm:mt-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Especies</h3>
                <div className="grid gap-4 sm:gap-6">
                  {tour.fullDetails.species.map((species, index) => (
                    <div key={index} className="border border-border rounded-lg p-4 sm:p-6 bg-card">
                      <h4 className="font-semibold text-base sm:text-lg mb-3 text-foreground">{species.name}</h4>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {parseBoldText(species.description)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Activity Cards Section */}
            {tour.fullDetails?.activityCards && tour.fullDetails.activityCards.length > 0 && (
              <div className="mt-6 sm:mt-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Actividades</h3>
                <div className="grid gap-4 sm:gap-6">
                  {tour.fullDetails.activityCards.map((card, index) => (
                    <div key={index} className="border border-border rounded-lg p-4 sm:p-6 bg-card">
                      <h4 className="font-semibold text-base sm:text-lg mb-3 text-foreground">{card.title}</h4>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {parseBoldText(card.content)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="sticky bottom-0 bg-background border-t px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent text-sm sm:text-base">
            Cerrar
          </Button>
          <Button asChild className="flex-1 text-sm sm:text-base">
            <a
              href={`https://wa.me/51921480877?text=Hola, me interesa el tour: ${tour.fullDetails?.title || tour.name}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reservar por WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
