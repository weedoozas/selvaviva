"use client"
import { Button } from "@/components/ui/button"
import { Shield, Zap, Heart, Users, Fish, Sparkles, Building2, Trees, Mountain } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function NosotrosPage() {
  const { t } = useLanguage()

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/nosotros-hero.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-primary/40" />

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{t("about.hero.title")}</h1>
          <p className="text-xl md:text-2xl mb-3 text-balance">{t("about.hero.subtitle")}</p>
          <p className="text-2xl md:text-3xl font-semibold text-accent">{t("about.hero.years")}</p>
        </div>
      </section>

      {/* Sección 1 - Introducción Emocional */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">{t("about.intro.title")}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">{t("about.intro.p1")}</p>
              <p className="text-lg text-muted-foreground leading-relaxed">{t("about.intro.p2")}</p>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <img src="/nosotros-intro.jpg" alt={t("about.intro.imageAlt")} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Sección 2 - Nuestra Trayectoria */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-balance">
              {t("about.trajectory.title")}
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/nosotros-trayectoria.jpg"
                  alt={t("about.trajectory.imageAlt")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <p className="text-lg leading-relaxed">{t("about.trajectory.p1")}</p>
                <p className="text-lg leading-relaxed">{t("about.trajectory.p2")}</p>
                <p className="text-lg leading-relaxed font-medium">{t("about.trajectory.p3")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 3 - Elige tu propia aventura */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("about.choose.title")}</h2>
              <p className="text-xl text-muted-foreground">{t("about.choose.subtitle")}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Tarjeta 1 */}
              <div className="group bg-card border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{t("about.choose.iquitos")}</h3>
                </div>
                <p className="text-muted-foreground">{t("about.choose.iquitosDesc")}</p>
              </div>

              {/* Tarjeta 2 */}
              <div className="group bg-card border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Trees className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{t("about.choose.conventional")}</h3>
                </div>
                <p className="text-muted-foreground">{t("about.choose.conventionalDesc")}</p>
              </div>

              {/* Tarjeta 3 */}
              <div className="group bg-card border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mountain className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{t("about.choose.extreme")}</h3>
                </div>
                <p className="text-muted-foreground">{t("about.choose.extremeDesc")}</p>
              </div>

              {/* Tarjeta 4 */}
              <div className="group bg-card border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{t("about.choose.ancestral")}</h3>
                </div>
                <p className="text-muted-foreground">{t("about.choose.ancestralDesc")}</p>
              </div>

              {/* Tarjeta 5 */}
              <div className="group bg-card border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Fish className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{t("about.choose.fishing")}</h3>
                </div>
                <p className="text-muted-foreground">{t("about.choose.fishingDesc")}</p>
              </div>

              {/* Tarjeta 6 */}
              <div className="group bg-card border rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{t("about.choose.healing")}</h3>
                </div>
                <p className="text-muted-foreground">{t("about.choose.healingDesc")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 4 - ¿Por qué confiar en Selva Viva? */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{t("about.trust.title")}</h2>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{t("about.trust.safety")}</h3>
                <p className="text-white/90 leading-relaxed">{t("about.trust.safetyDesc")}</p>
              </div>

              {/* Card 2 */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{t("about.trust.flexibility")}</h3>
                <p className="text-white/90 leading-relaxed">{t("about.trust.flexibilityDesc")}</p>
              </div>

              {/* Card 3 */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{t("about.trust.commitment")}</h3>
                <p className="text-white/90 leading-relaxed">{t("about.trust.commitmentDesc")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 5 - CTA Final */}
      <section className="relative py-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/nosotros-cta.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/60 opacity-60" />

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">{t("about.cta.title")}</h2>
            <p className="text-lg md:text-xl mb-8 text-balance">{t("about.cta.description")}</p>
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <a
                href="https://wa.me/51921480877?text=Hola,%20quiero%20solicitar%20un%20tour%20personalizado"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("about.cta.button")}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
