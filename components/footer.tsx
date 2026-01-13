"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from "lucide-react"
import { PolicyModal } from "./policy-modal"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTitle, setModalTitle] = useState("")
  const { t } = useLanguage()

  const openModal = (title: string) => {
    setModalTitle(title)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
  }

  return (
    <>
      <footer className="relative bg-primary text-primary-foreground">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(/imagenfooter2.jpeg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(20, 83, 45, 0.6), rgba(15, 65, 35, 0.65))",
          }}
        />

        <div className="relative container mx-auto px-4 py-8 sm:py-10 md:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Columna 1 – Marca */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{t("footer.brand")}</h2>
              <p className="text-primary-foreground/80 leading-relaxed mb-3 sm:mb-4 text-sm">
                {t("footer.description")}
              </p>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://wa.me/51921480877"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Columna 2 – Enlaces Rápidos */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">{t("footer.quickLinks")}</h3>
              <nav className="flex flex-col gap-2">
                <Link href="/" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  {t("nav.home")}
                </Link>
                <Link href="/tours" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  {t("nav.tours")}
                </Link>
                <Link
                  href="/tours-extremos"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.extremeTours")}
                </Link>
                <Link
                  href="/nosotros"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.about")}
                </Link>
                <Link
                  href="/contacto"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.contact")}
                </Link>
              </nav>
            </div>

            {/* Columna 3 – Información */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">{t("footer.information")}</h3>
              <nav className="flex flex-col gap-2">
                <Link href="#" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  {t("footer.faq")}
                </Link>
                <button
                  onClick={() => openModal(t("footer.cancellation"))}
                  className="text-left text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("footer.cancellation")}
                </button>
                <button
                  onClick={() => openModal(t("footer.terms"))}
                  className="text-left text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("footer.terms")}
                </button>
                <button
                  onClick={() => openModal(t("footer.privacy"))}
                  className="text-left text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("footer.privacy")}
                </button>
                <Link href="#" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  {t("footer.responsibleTravel")}
                </Link>
              </nav>
            </div>

            {/* Columna 4 – Contacto */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">{t("footer.contact")}</h3>
              <div className="space-y-3 text-sm">
                <p className="flex items-start gap-2 text-primary-foreground/80">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{t("footer.location")}</span>
                </p>
                <p className="flex items-center gap-2 text-primary-foreground/80">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <a href="https://wa.me/51921480877" className="hover:text-accent transition-colors">
                    WhatsApp: +51 921 480 877
                  </a>
                </p>
                <p className="flex items-center gap-2 text-primary-foreground/80">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <a href="mailto:informes@selvavivaamazon.com" className="hover:text-accent transition-colors">
                    informes@selvavivaamazon.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-4 sm:pt-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs text-primary-foreground/60">
              <p className="text-center sm:text-left">{t("footer.copyright")}</p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                <button onClick={() => openModal(t("footer.privacy"))} className="hover:text-accent transition-colors">
                  {t("footer.privacy")}
                </button>
                <button onClick={() => openModal(t("footer.terms"))} className="hover:text-accent transition-colors">
                  {t("footer.terms")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <PolicyModal isOpen={modalOpen} onClose={closeModal} title={modalTitle} />
    </>
  )
}
