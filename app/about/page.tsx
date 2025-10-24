"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import About from "@/components/about"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="bg-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="w-36 h-36 rounded-full overflow-hidden shadow-lg">
              <img src="/logo1.jpg" alt="NILWALA SPICES logo" className="w-full h-full object-cover" />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground">About NILWALA SPICES</h1>
            <p className="text-foreground/70 max-w-2xl">
              NILWALA SPICES sources, selects, and delivers premium spices with an emphasis on quality, traceability,
              and sustainable practices. Our team hand-selects each batch to ensure the best flavor and aroma reaches your
              kitchen.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-6">
              <div className="bg-muted rounded-lg p-6">
                <h4 className="font-semibold mb-2">Our Mission</h4>
                <p className="text-sm text-foreground/70">Deliver the freshest, highest-quality spices to home cooks and chefs worldwide.</p>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h4 className="font-semibold mb-2">Our Values</h4>
                <p className="text-sm text-foreground/70">Quality, Sustainability, Fair Trade, Transparency.</p>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h4 className="font-semibold mb-2">Contact</h4>
                <p className="text-sm text-foreground/70">Email: info@nilwalaspices.com</p>
                <p className="text-sm text-foreground/70">Phone: +1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reuse About component for more detailed content */}
      <About />

      <Footer />
    </main>
  )
}
