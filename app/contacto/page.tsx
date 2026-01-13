"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin, MessageSquare, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/contexts/language-context"

export default function ContactoPage() {
  const { t } = useLanguage()

  const [isOpen, setIsOpen] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    type: "",
    date: "",
    message: "",
  })

  const phoneNumber = "51921480877"
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    "Hola, quiero información para reservar un tour con Selva Viva Amazon.",
  )}`

  const scrollToForm = () => {
    const form = document.getElementById("contact-form")
    form?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(t("contact.form.successMessage"))
    setFormData({ name: "", email: "", whatsapp: "", type: "", date: "", message: "" })
  }

  const sendViaWhatsApp = () => {
    const message = `
Nombre: ${formData.name}
Email: ${formData.email}
WhatsApp: ${formData.whatsapp}
Tipo de experiencia: ${formData.type}
Fecha tentativa: ${formData.date || "No especificada"}
Mensaje: ${formData.message}
    `.trim()

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank")
  }

  const faqs = [
    {
      question: t("contact.faq.q1"),
      answer: t("contact.faq.a1"),
    },
    {
      question: t("contact.faq.q2"),
      answer: t("contact.faq.a2"),
    },
    {
      question: t("contact.faq.q3"),
      answer: t("contact.faq.a3"),
    },
    {
      question: t("contact.faq.q4"),
      answer: t("contact.faq.a4"),
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative -mt-16 sm:-mt-20 md:-mt-24 pt-32 sm:pt-40 md:pt-48 pb-12 sm:pb-16 md:pb-24 bg-cover bg-center"
        style={{
          backgroundImage: "url('/imagencontacto1.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-primary/60" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance text-background px-2">
              {t("contact.hero.title")}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-background/90 mb-6 sm:mb-8 text-pretty px-2">
              {t("contact.hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-background w-full sm:w-auto">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  {t("contact.hero.whatsappButton")}
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToForm}
                className="border-background/80 text-background bg-transparent hover:bg-background/10 w-full sm:w-auto"
              >
                <MessageSquare className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                {t("contact.hero.messageButton")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {/* WhatsApp Card */}
            <div className="bg-card border rounded-xl p-5 sm:p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2">{t("contact.quickContact.whatsapp")}</h3>
              <p className="text-sm sm:text-base text-foreground font-medium mb-1">
                {t("contact.quickContact.whatsappNumber")}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                {t("contact.quickContact.whatsappDesc")}
              </p>
              <Button size="sm" asChild className="w-full">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  {t("contact.quickContact.whatsappButton")}
                </a>
              </Button>
            </div>

            {/* Email Card */}
            <div className="bg-card border rounded-xl p-5 sm:p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2">{t("contact.quickContact.email")}</h3>
              <p className="text-sm sm:text-base text-foreground font-medium mb-4">
                {t("contact.quickContact.emailAddress")}
              </p>
              <Button size="sm" variant="outline" asChild className="w-full bg-transparent">
                <a href="mailto:info@selvaviva.com">{t("contact.quickContact.emailButton")}</a>
              </Button>
            </div>

            {/* Location Card */}
            <div className="bg-card border rounded-xl p-5 sm:p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-secondary" />
              </div>
              <h3 className="font-bold text-base sm:text-lg mb-2">{t("contact.quickContact.location")}</h3>
              <p className="text-sm sm:text-base text-foreground font-medium mb-1">
                {t("contact.quickContact.locationCity")}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">{t("contact.quickContact.locationCountry")}</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">{t("contact.quickContact.locationDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Map Section */}
      <section id="contact-form" className="py-12 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* Form */}
            <div className="bg-card border rounded-xl p-5 sm:p-6 md:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">{t("contact.form.title")}</h2>
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    {t("contact.form.name")}
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t("contact.form.namePlaceholder")}
                    className="text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    {t("contact.form.email")}
                  </label>
                  <Input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t("contact.form.emailPlaceholder")}
                    className="text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    {t("contact.form.whatsapp")}
                  </label>
                  <Input
                    required
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder={t("contact.form.whatsappPlaceholder")}
                    className="text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    {t("contact.form.type")}
                  </label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs sm:text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">{t("contact.form.typePlaceholder")}</option>
                    <option value="tours">{t("contact.form.typeOption1")}</option>
                    <option value="tours-extremos">{t("contact.form.typeOption2")}</option>
                    <option value="personalizada">{t("contact.form.typeOption3")}</option>
                    <option value="comunidad">{t("contact.form.typeOption4")}</option>
                    <option value="pesca">{t("contact.form.typeOption5")}</option>
                    <option value="ayahuasca">{t("contact.form.typeOption6")}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    {t("contact.form.date")}
                  </label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    {t("contact.form.message")}
                  </label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t("contact.form.messagePlaceholder")}
                    rows={5}
                    className="text-sm sm:text-base"
                  />
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent text-sm sm:text-base"
                    size="lg"
                    onClick={sendViaWhatsApp}
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    {t("contact.form.sendWhatsapp")}
                  </Button>
                </div>
              </form>
            </div>

            {/* Map */}
            <div className="space-y-4">
              <div className="bg-card border rounded-xl overflow-hidden shadow-sm h-[300px] sm:h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254859.42908516765!2d-73.40713654999999!3d-3.7436735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ea1062d16fd487%3A0x4c4bf9e1fa2fe88c!2sIquitos%2C%20Peru!5e0!3m2!1sen!2s!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="bg-card border rounded-xl p-4 sm:p-6">
                <h3 className="font-bold text-sm sm:text-base mb-2">{t("contact.schedule.title")}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-2 sm:mb-3">{t("contact.schedule.hours")}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{t("contact.schedule.response")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 px-2">
              {t("contact.faq.title")}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setIsOpen(isOpen === index ? null : index)}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-semibold text-sm sm:text-base text-balance pr-2">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 sm:h-5 sm:w-5 transition-transform flex-shrink-0 ${
                        isOpen === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen === index && (
                    <div className="px-4 sm:px-6 pb-3 sm:pb-4">
                      <p className="text-xs sm:text-sm text-muted-foreground text-pretty">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance text-background px-2">
              {t("contact.cta.title")}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 text-pretty text-background px-4">
              {t("contact.cta.subtitle")}
            </p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-background w-full sm:w-auto">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                {t("contact.cta.button")}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
