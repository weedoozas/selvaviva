"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle, Clock, TrendingUp, Shield, Users, MapPin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function ToursExtremosPage() {
  const { t } = useLanguage()

  const extremeTours = [
    {
      id: 1,
      name: t("extremeTours.tour1.name"),
      duration: t("extremeTours.tour1.duration"),
      difficulty: t("extremeTours.tour1.difficulty"),
      price: 690,
      image: "/expedition-deep-jungle.jpg",
      description: t("extremeTours.tour1.description"),
    },
    {
      id: 2,
      name: t("extremeTours.tour2.name"),
      duration: t("extremeTours.tour2.duration"),
      difficulty: t("extremeTours.tour2.difficulty"),
      price: 590,
      image: "/survival-jungle-camp.jpg",
      description: t("extremeTours.tour2.description"),
    },
    {
      id: 3,
      name: t("extremeTours.tour3.name"),
      duration: t("extremeTours.tour3.duration"),
      difficulty: t("extremeTours.tour3.difficulty"),
      price: 420,
      image: "/images/ranas-gigantes.jpg",
      description: t("extremeTours.tour3.description"),
    },
    {
      id: 4,
      name: t("extremeTours.tour4.name"),
      duration: t("extremeTours.tour4.duration"),
      difficulty: t("extremeTours.tour4.difficulty"),
      price: 280,
      image: "/nocturnal-wildlife-expedition.jpg",
      description: t("extremeTours.tour4.description"),
    },
    {
      id: 5,
      name: t("extremeTours.tour5.name"),
      duration: t("extremeTours.tour5.duration"),
      difficulty: t("extremeTours.tour5.difficulty"),
      price: 820,
      image: "/secret-amazon-trails.jpg",
      description: t("extremeTours.tour5.description"),
    },
    {
      id: 6,
      name: t("extremeTours.tour6.name"),
      duration: t("extremeTours.tour6.duration"),
      difficulty: t("extremeTours.tour6.difficulty"),
      price: 650,
      image: "/extreme-amazon-trekking.jpg",
      description: t("extremeTours.tour6.description"),
    },
  ]

  const getDifficultyBadge = (difficulty: string) => {
    if (difficulty.includes(t("extremeTours.tour2.difficulty")) || difficulty.includes("Very High")) {
      return {
        text: t("extremeTours.difficulty.extreme"),
        circleColor: "bg-red-500",
        bgColor: "bg-white/90",
        textColor: "text-gray-900",
      }
    }
    if (difficulty === t("extremeTours.tour1.difficulty") || difficulty === "High") {
      return {
        text: t("extremeTours.difficulty.veryDifficult"),
        circleColor: "bg-orange-500",
        bgColor: "bg-white/90",
        textColor: "text-gray-900",
      }
    }
    if (difficulty.includes(t("extremeTours.tour4.difficulty")) || difficulty.includes("Medium")) {
      return {
        text: t("extremeTours.difficulty.difficult"),
        circleColor: "bg-yellow-500",
        bgColor: "bg-white/90",
        textColor: "text-gray-900",
      }
    }
    return {
      text: t("extremeTours.difficulty.moderate"),
      circleColor: "bg-green-500",
      bgColor: "bg-white/90",
      textColor: "text-gray-900",
    }
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/extreme-adventure-amazon-hero.jpg')",
          }}
        />
        <div className="relative z-20 container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 text-balance">
            {t("extremeTours.hero.title")}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto text-balance px-2">
            {t("extremeTours.hero.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white gap-2 w-full sm:w-auto" asChild>
              <a
                href="https://wa.me/51921480877?text=Hola,%20me%20gustaría%20reservar%20un%20tour%20extremo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                {t("extremeTours.hero.whatsappButton")}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent w-full sm:w-auto"
              asChild
            >
              <Link href="/tours">{t("extremeTours.hero.allToursButton")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t("extremeTours.intro.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-12 sm:py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {extremeTours.map((tour) => (
              <Card key={tour.id} className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{
                      backgroundImage: `url('${tour.image}')`,
                    }}
                  />
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                    <span
                      className={`${getDifficultyBadge(tour.difficulty).bgColor} ${getDifficultyBadge(tour.difficulty).textColor} text-xs font-semibold px-2.5 py-1.5 sm:px-3 rounded-full shadow-lg flex items-center gap-2`}
                    >
                      <span className={`w-2 h-2 rounded-full ${getDifficultyBadge(tour.difficulty).circleColor}`} />
                      {getDifficultyBadge(tour.difficulty).text}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-balance">{tour.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
                    {tour.description}
                  </p>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base"
                    asChild
                  >
                    <a
                      href={`https://wa.me/51921480877?text=${encodeURIComponent(`Hola, estoy interesado/a en ${tour.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("extremeTours.button.reserve")}
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety and Experience Section */}
      <section className="py-12 sm:py-16 bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: "url('/amazon-safety-guides.jpg')",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance">
              {t("extremeTours.safety.title")}
            </h2>
            <p className="text-base sm:text-lg text-primary-foreground/90 text-balance">
              {t("extremeTours.safety.subtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/20 flex items-center justify-center mb-3 sm:mb-4">
                <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{t("extremeTours.safety.certifiedGuides")}</h3>
              <p className="text-xs sm:text-sm text-primary-foreground/80">
                {t("extremeTours.safety.certifiedGuidesDesc")}
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/20 flex items-center justify-center mb-3 sm:mb-4">
                <TrendingUp className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{t("extremeTours.safety.equipment")}</h3>
              <p className="text-xs sm:text-sm text-primary-foreground/80">{t("extremeTours.safety.equipmentDesc")}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/20 flex items-center justify-center mb-3 sm:mb-4">
                <Users className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{t("extremeTours.safety.smallGroups")}</h3>
              <p className="text-xs sm:text-sm text-primary-foreground/80">
                {t("extremeTours.safety.smallGroupsDesc")}
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/20 flex items-center justify-center mb-3 sm:mb-4">
                <MapPin className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{t("extremeTours.safety.localOperators")}</h3>
              <p className="text-xs sm:text-sm text-primary-foreground/80">
                {t("extremeTours.safety.localOperatorsDesc")}
              </p>
            </div>
            <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/20 flex items-center justify-center mb-3 sm:mb-4">
                <Clock className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{t("extremeTours.safety.experience")}</h3>
              <p className="text-xs sm:text-sm text-primary-foreground/80">{t("extremeTours.safety.experienceDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance">
              {t("extremeTours.cta.title")}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 text-balance">
              {t("extremeTours.cta.subtitle")}
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white gap-2 w-full sm:w-auto" asChild>
              <a
                href="https://wa.me/51921480877?text=Hola,%20me%20gustaría%20información%20sobre%20tours%20extremos"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                {t("extremeTours.cta.button")}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
