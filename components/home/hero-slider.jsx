"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const slides = [
  {
    id: 1,
    image: "/images/slider3.webp",
    width: 1376,
    height: 774,
    title: "Temple Tour Packages from Chennai – Book Now",
    description:"Explore divine temples like Tirupati, Rameswaram & Kanchipuram. Garuda offers trusted temple tour packages from Chennai with expert planning.",
    buttonText: "View Packages",
  },
  {
    id: 2,
    image: "/images/hero2.webp",
    width: 1376,
    height: 774,
    title: "Chennai to Tirupati One Day Tour – Fast & Easy",
    description:"Book your Chennai to Tirupati one day package with VIP darshan, smooth travel & quick booking via Garuda.",
    buttonText:"Book 1-Day Trip"
  },
  {
    id: 3,
    image: "/images/hero1.webp",
    width: 1376,
    height: 774,
    title: "Tirupati Darshan Package from Chennai – VIP & Quick",
    description:" Choose Garuda's VIP Tirupati darshan package from Chennai for a peaceful, guided temple visit with fast-track access.",
    buttonText: "Book VIP Darshan",
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }
  
  return (
    <section className="relative h-[450px] md:h-[550px] lg:h-[640px] overflow-hidden">
      {slides.map((slide, index) => {
        // Only the first slide is the page H1; the rest are H2 (one H1 per page)
        const Heading = index === 0 ? "h1" : "h2"
        return (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative w-full h-full">
          <Image
            src={slide.image}
            alt={slide.title}
            title={slide.title}
             fill
             priority   
             sizes="100vw"
             style={{ objectFit: "cover", objectPosition: "center" }}
             className="object-cover object-center"
              quality={index === 0 ? 90 : 80}
             />
            {/* Enhanced Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />

            {/* Enhanced Content */}
            <div className="relative z-10 flex items-center justify-center h-full">
              <div className="text-center text-white px-4 max-w-5xl">
          
                <Heading className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight drop-shadow-2xl">
                  <span className="bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 bg-clip-text text-transparent drop-shadow-lg">
                    { slide.title}
                  </span>
                </Heading>
                <p className="text-base md:text-lg lg:text-xl mb-8 leading-relaxed opacity-95 drop-shadow-md max-w-3xl mx-auto font-light">
                  {slide.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="#booking">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 rounded-xl">
                      {"Book Now"}
                    </Button>
                  </a>
                 
                </div>
                
       
              </div>
            </div>
          </div>
        </div>
        )
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200 z-20"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200 z-20"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide ? "bg-white" : "bg-white bg-opacity-50 hover:bg-opacity-75"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
