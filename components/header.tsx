"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/tours", label: t("nav.tours") },
    { href: "/tours-extremos", label: t("nav.extremeTours") },
    { href: "/nosotros", label: t("nav.about") },
    { href: "/contacto", label: t("nav.contact") },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-primary/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-24 lg:h-31 xl:h-36">
          {/* Logo */}
          <Link href="/" className="flex items-center" onClick={handleNavClick}>
            <Image
              src="/logo-selva-viva.png"
              alt="Selva Viva Amazon Expeditions"
              width={400}
              height={120}
              className="h-14 sm:h-16 md:h-20 lg:h-36 xl:h-40 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-12">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-primary-foreground hover:text-accent transition-colors font-medium lg:text-base xl:text-xl whitespace-nowrap"
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Language Toggle - Desktop */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <button
              onClick={() => setLanguage("es")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 lg:gap-2 lg:px-4 lg:py-2 transition-all rounded-full ${
                language === "es"
                  ? "bg-accent text-primary font-bold shadow-md border-2 border-accent"
                  : "text-primary-foreground/70 hover:text-accent hover:bg-primary-foreground/10"
              }`}
              aria-label={t("header.changeToSpanish")}
            >
              <Image
                src="/flag-spain.png"
                alt="Bandera de España"
                width={20}
                height={14}
                className="object-cover rounded-sm lg:w-[26px] lg:h-[18px] xl:w-[28px] xl:h-[20px]"
              />
              <span className="text-sm lg:text-base xl:text-lg">ES</span>
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 lg:gap-2 lg:px-4 lg:py-2 transition-all rounded-full ${
                language === "en"
                  ? "bg-accent text-primary font-bold shadow-md border-2 border-accent"
                  : "text-primary-foreground/70 hover:text-accent hover:bg-primary-foreground/10"
              }`}
              aria-label={t("header.changeToEnglish")}
            >
              <Image
                src="/flag-usa.png"
                alt="US Flag"
                width={20}
                height={14}
                className="object-cover rounded-sm lg:w-[26px] lg:h-[18px] xl:w-[28px] xl:h-[20px]"
              />
              <span className="text-sm lg:text-base xl:text-lg">EN</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-primary-foreground hover:bg-primary-foreground/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-primary-foreground/20 bg-primary/95 backdrop-blur-sm">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10 transition-colors font-medium py-3 px-2 rounded-md"
                  onClick={handleNavClick}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 pt-4 mt-2 border-t border-primary-foreground/20">
                <button
                  onClick={() => {
                    setLanguage("es")
                    setIsMobileMenuOpen(false)
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 transition-all rounded-full ${
                    language === "es"
                      ? "bg-accent text-primary font-bold shadow-md"
                      : "text-primary-foreground/70 hover:text-accent hover:bg-primary-foreground/10"
                  }`}
                  aria-label={t("header.changeToSpanish")}
                >
                  <Image
                    src="/flag-spain.png"
                    alt="Bandera de España"
                    width={24}
                    height={16}
                    className="object-cover rounded-sm"
                  />
                  <span className="text-sm">{t("header.spanish")}</span>
                </button>
                <button
                  onClick={() => {
                    setLanguage("en")
                    setIsMobileMenuOpen(false)
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 transition-all rounded-full ${
                    language === "en"
                      ? "bg-accent text-primary font-bold shadow-md"
                      : "text-primary-foreground/70 hover:text-accent hover:bg-primary-foreground/10"
                  }`}
                  aria-label={t("header.changeToEnglish")}
                >
                  <Image src="/flag-usa.png" alt="US Flag" width={24} height={16} className="object-cover rounded-sm" />
                  <span className="text-sm">{t("header.english")}</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
