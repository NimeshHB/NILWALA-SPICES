"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import ProductCarousel from "@/components/product-carousel"
import FeaturedProducts from "@/components/featured-products"
import AdvertSection from "@/components/advert-section"
import About from "@/components/about"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
  <Hero />
  <ProductCarousel />
  <AdvertSection />
  <FeaturedProducts />
  <About />
      <Footer />
    </main>
  )
}
