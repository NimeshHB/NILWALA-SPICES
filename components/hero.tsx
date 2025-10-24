"use client"

import { ChevronLeft, ChevronRight, Leaf, Percent, BookOpen } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const slides = [
  {
    id: 1,
    title: "CINNAMON STICK",
    subtitle: "NILWALA Spices",
    description:
      "Whole cinnamon sticks—aromatic and flavorful. Ideal for infusing teas, stews, and desserts with a warm, sweet-spicy note. cinamon stick",
    image: "/1.png?height=400&width=400",
  },
  {
    id: 2,
    title: "CINNAMON POWDER",
    subtitle: "NILWALA Spices",
    description:
      "Finely ground cinnamon powder — warm, sweet, and intensely aromatic. Perfect for baking, beverages, smoothies, and seasoning both sweet and savory dishes. Delivers an even, long-lasting cinnamon flavor.",
    image: "/2.png?height=400&width=400",
  },
  {
    id: 3,
    title: "CINNAMON STICK",
    subtitle: "NILWALA Spices",
    description:
      "Whole cinnamon sticks—aromatic and flavorful. Ideal for infusing teas, stews, and desserts with a warm, sweet-spicy note. cinamon stick",
    image: "/5.png?height=400&width=400",
  },

]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % slides.length)
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length)

  const slide = slides[current]

  return (
    <section className="bg-gradient-to-b from-white to-muted py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold text-primary mb-3 tracking-widest uppercase">NILWALA SPICES</p>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              {slide.title}
            </h1>
            <p className="text-foreground/70 text-base leading-relaxed mb-8 font-light">{slide.description}</p>
            <Link
              href="/shop"
              className="bg-primary text-white px-8 py-4 rounded-full font-semibold w-fit hover:bg-primary/90 transition duration-300 shadow-lg hover:shadow-xl"
            >
              Shop Now
            </Link>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-3xl"></div>
            <img
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              className="w-full max-w-sm h-auto object-contain relative z-10"
            />
          </div>
        </div>

        <div className="flex justify-center items-center gap-6 mt-12">
          <button
            onClick={prev}
            className="p-3 rounded-full border-2 border-primary/20 hover:border-primary hover:bg-primary/10 text-foreground hover:text-primary transition duration-300"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`rounded-full transition duration-300 ${
                  idx === current ? "bg-primary w-8 h-3" : "bg-muted w-3 h-3 hover:bg-primary/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full border-2 border-primary/20 hover:border-primary hover:bg-primary/10 text-foreground hover:text-primary transition duration-300"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Small banners row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div
            className="flex items-center gap-3 bg-white/90 p-3 rounded-lg shadow-sm transform transition ease-out duration-300 hover:shadow-md hover-lift animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center text-primary">
              <Leaf size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">ORGANIC QUALITY</div>
              <div className="text-xs text-foreground/60">Sustainably sourced</div>
            </div>
          </div>

          <div
            className="flex items-center gap-3 bg-white/90 p-3 rounded-lg shadow-sm transform transition ease-out duration-300 hover:shadow-md hover-lift animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            <div className="w-10 h-10 bg-orange-50 rounded-md flex items-center justify-center text-orange-500">
              <Percent size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">SAVE 20%+</div>
              <div className="text-xs text-foreground/60">On bulk purchases</div>
            </div>
          </div>

          <div
            className="flex items-center gap-3 bg-white/90 p-3 rounded-lg shadow-sm transform transition ease-out duration-300 hover:shadow-md hover-lift animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <div className="w-10 h-10 bg-green-50 rounded-md flex items-center justify-center text-green-600">
              <BookOpen size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">SPICE RECIPES</div>
              <div className="text-xs text-foreground/60">Tasty ideas & tips</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
