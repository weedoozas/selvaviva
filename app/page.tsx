"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle, Shield, Map, Leaf, Star } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export default function Home() {
  const { t } = useLanguage()

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const heroImages = [
    "/images/fondohero1.jpg",
    "/images/fondohero2.jpg",
    "/images/fondohero3.jpg",
    "/images/fondohero4.jpg",
    "/images/fondohero5.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 10000)

    return () => clearInterval(interval)
  }, [heroImages.length])

  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const testimonials = [
    { key: 1, color: "bg-green-50", rating: 5, photo: "/testimonial-1.jpg", location: "Iquitos, Loreto" },
    { key: 2, color: "bg-blue-50", rating: 5, photo: "/testimonial-2.jpg", location: "Iquitos, Loreto" },
    { key: 3, color: "bg-teal-50", rating: 5, photo: "/testimonial-3.jpg", location: "Iquitos, Loreto" },
    { key: 4, color: "bg-amber-50", rating: 4, photo: "/testimonial-4.jpg", location: "Iquitos, Loreto" },
    { key: 5, color: "bg-emerald-50", rating: 5, photo: "/testimonial-5.jpg", location: "Iquitos, Loreto" },
    { key: 6, color: "bg-cyan-50", rating: 5, photo: "/testimonial-6.jpg", location: "Iquitos, Loreto" },
    { key: 7, color: "bg-lime-50", rating: 5, photo: "/testimonial-7.jpg", location: "Iquitos, Loreto" },
    { key: 8, color: "bg-stone-50", rating: 4, photo: "/testimonial-8.jpg", location: "Iquitos, Loreto" },
    { key: 9, color: "bg-green-100", rating: 5, photo: "/testimonial-9.jpg", location: "Iquitos, Loreto" },
    { key: 10, color: "bg-sky-50", rating: 5, photo: "/testimonial-10.jpg", location: "Iquitos, Loreto" },
    { key: 11, color: "bg-teal-100", rating: 5, photo: "/testimonial-11.jpg", location: "Iquitos, Loreto" },
    { key: 12, color: "bg-orange-50", rating: 4, photo: "/testimonial-12.jpg", location: "Iquitos, Loreto" },
    { key: 13, color: "bg-emerald-100", rating: 5, photo: "/testimonial-13.jpg", location: "Iquitos, Loreto" },
    { key: 14, color: "bg-slate-50", rating: 5, photo: "/testimonial-14.jpg", location: "Iquitos, Loreto" },
    { key: 15, color: "bg-green-50", rating: 5, photo: "/testimonial-15.jpg", location: "Iquitos, Loreto" },
  ]

  useEffect(() => {
    if (!isHovering) {
      const interval = setInterval(() => {
        setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
      }, 10000)
      return () => clearInterval(interval)
    }
  }, [isHovering, testimonials.length])

  useEffect(() => {
    if (carouselRef.current && !isDragging) {
      const cardWidth = carouselRef.current.scrollWidth / testimonials.length
      carouselRef.current.scrollTo({
        left: cardWidth * testimonialIndex,
        behavior: "smooth",
      })
    }
  }, [testimonialIndex, isDragging, testimonials.length])

  const handlePrevious = () => {
    setTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - carouselRef.current.offsetLeft)
    setScrollLeft(carouselRef.current.scrollLeft)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return
    e.preventDefault()
    const x = e.pageX - carouselRef.current.offsetLeft
    const walk = (x - startX) * 2
    carouselRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const experienceCards = [
    {
      title: t("home.choose.culture"),
      description: t("home.choose.cultureDesc"),
      image: "/amazon-native-community-cultural-connection-indige.jpg",
    },
    {
      title: t("home.choose.wildlife"),
      description: t("home.choose.wildlifeDesc"),
      image: "/amazon-wildlife-encounter-animals-dolphins-monkeys.jpg",
    },
    {
      title: t("home.choose.adventure"),
      description: t("home.choose.adventureDesc"),
      image: "/deep-amazon-jungle-exploration-dense-forest-advent.jpg",
    },
  ]

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Images - Sliding Carousel */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-all duration-1000 ease-in-out"
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: `translateX(${(index - currentImageIndex) * 100}%)`,
                opacity: index === currentImageIndex ? 1 : 0.5,
              }}
            />
          ))}
        </div>

        {/* Text Overlay */}
        <div className="relative z-20 container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight text-balance px-2" style={{ textShadow: '0 2px 8px rgba(5, 20, 10, 0.6)' }}>
              {t("home.hero.title")}
            </h1>

            <p className="text-white/95 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 leading-tight px-2" style={{ textShadow: '0 2px 6px rgba(5, 20, 10, 0.5)' }}>
              {t("home.hero.subtitle")}
            </p>

            <p className="text-white/95 text-lg sm:text-xl md:text-2xl mb-8 sm:mb-10 leading-relaxed px-2" style={{ textShadow: '0 2px 4px rgba(5, 20, 10, 0.5)' }}>
              {t("home.hero.years")}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 sm:px-8 w-full sm:w-auto"
              >
                <Link href="/tours">{t("home.hero.cta")}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 font-semibold px-6 sm:px-8 w-full sm:w-auto"
              >
                <a href="https://wa.me/51921480877" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  {t("home.hero.whatsapp")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="py-16 sm:py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center max-w-6xl mx-auto">
            {/* Left Column - Image */}
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/amazon-guides-leading-tourists-jungle-boat-profess.jpg"
                alt={t("home.about.imageAlt")}
                fill
                className="object-cover"
              />
            </div>

            {/* Right Column - Text */}
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                {t("home.about.title")}
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                {t("home.about.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUÉ HACE ÚNICA LA EXPERIENCIA - 3 Block Grid */}
      <section className="py-16 sm:py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
              <div className="text-center">
                <div className="flex justify-center mb-4 sm:mb-6">
                  <div className="bg-primary/10 p-4 sm:p-5 rounded-full">
                    <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                  {t("home.unique.security")}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed px-2">
                  {t("home.unique.securityDesc")}
                </p>
              </div>

              <div className="text-center">
                <div className="flex justify-center mb-4 sm:mb-6">
                  <div className="bg-primary/10 p-4 sm:p-5 rounded-full">
                    <Map className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                  {t("home.unique.localKnowledge")}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed px-2">
                  {t("home.unique.localKnowledgeDesc")}
                </p>
              </div>

              <div className="text-center">
                <div className="flex justify-center mb-4 sm:mb-6">
                  <div className="bg-primary/10 p-4 sm:p-5 rounded-full">
                    <Leaf className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                  {t("home.unique.nature")}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed px-2">
                  {t("home.unique.natureDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL IMMERSIVE SECTION - Full Width with Text Overlay */}
      <section className="relative h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(/images/imagenpersonas.jpeg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Text Overlay */}
        <div className="relative z-20 container mx-auto px-4 sm:px-6">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-center max-w-4xl mx-auto leading-tight text-balance px-2">
            {t("home.immersive.quote")}
          </h2>
        </div>
      </section>

      {/* ELIGE CÓMO VIVIR LA AMAZONÍA - Mosaic Section */}
      <section className="py-16 sm:py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 sm:mb-16 text-foreground text-balance px-2">
              {t("home.choose.title")}
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              {t("home.choose.subtitle")}
            </p>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {experienceCards.map((card, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-lg shadow-md cursor-pointer h-[280px] sm:h-[320px]"
                >
                  <Image
                    src={card.image || "/placeholder.svg"}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                    <h3 className="text-lg sm:text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-white/90">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TOURS SECTION */}
      <section className="py-16 sm:py-20 md:py-28 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-foreground text-balance px-2">
                {t("home.featured.title")}
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                {t("home.featured.subtitle")}
              </p>
            </div>

            {/* Tours Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[1, 2, 3, 4].map((tour) => (
                <div key={tour} className="relative overflow-hidden rounded-lg shadow-lg h-[380px] sm:h-[400px]">
                  <Image
                    src={`/featured-tour-${tour}.jpg`}
                    alt={`${t("home.featured.tourAlt")} ${tour}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-16 sm:py-20 md:py-28 bg-background relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-foreground text-balance px-2">
                {t("home.testimonials.title")}
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                {t("home.testimonials.subtitle")}
              </p>
            </div>

            <div className="relative px-2 sm:px-12 md:px-16">
              <Carousel
                className="w-full"
                opts={{
                  align: "start",
                  loop: true,
                }}
              >
                <CarouselContent className="-ml-3 sm:-ml-4">
                  {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index} className="pl-3 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                      <Card
                        className={`${testimonial.color} border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col p-6 sm:p-8 rounded-2xl`}
                      >
                        <div className="flex items-start gap-3 mb-4">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden flex-shrink-0 shadow-md relative">
                            <Image
                              src={testimonial.photo || "/placeholder.svg"}
                              alt={t(`home.testimonials.${testimonial.key}.name`)}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-grow">
                            <p className="font-bold text-base sm:text-lg text-foreground">
                              {t(`home.testimonials.${testimonial.key}.name`)}
                            </p>
                            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                              {t(`home.testimonials.${testimonial.key}.time`)}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-0.5 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>

                        <p className="text-sm sm:text-base text-foreground/80 flex-grow leading-relaxed line-clamp-3">
                          {t(`home.testimonials.${testimonial.key}.text`)}
                        </p>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {/* Side navigation arrows */}
                <CarouselPrevious className="absolute -left-4 sm:-left-8 md:-left-12 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white shadow-lg hover:bg-gray-50 border-2 border-gray-200" />
                <CarouselNext className="absolute -right-4 sm:-right-8 md:-right-12 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white shadow-lg hover:bg-gray-50 border-2 border-gray-200" />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* LLAMADA A LA ACCIÓN FINAL */}
      <section className="py-16 sm:py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-foreground text-balance px-2">
              {t("home.cta.title")}
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed px-4">
              {t("home.cta.subtitle")}
            </p>
            <Button asChild size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
              <a
                href="https://wa.me/51921480877?text=Hola,%20me%20gustaría%20información%20sobre%20los%20tours."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                {t("home.cta.button")}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
