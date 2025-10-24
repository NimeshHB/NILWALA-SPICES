"use client"

import { Leaf, Truck, Award } from "lucide-react"

export default function About() {
  return (
    <section className="bg-gradient-to-b from-primary/8 to-secondary/8 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl"></div>
              <img
                src="/8.jpg?height=400&width=400"
                alt="Spice collection"
                className="w-full max-w-sm h-auto rounded-2xl shadow-lg relative z-10"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-primary mb-3 tracking-widest uppercase">About Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              About NILWALA SPICES
            </h2>
            <p className="text-foreground/70 leading-relaxed mb-6 font-light text-base">
              Selected spices are the best, hand-picked by experts and processed under strict hygiene standards. We
              believe in providing only the finest quality spices to our customers.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-10 font-light text-base">
              Though it is a new venture, we are committed to delivering the best quality spices. This is to ensure that
              our customers get the best value for their money.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Leaf className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Handpicked</h4>
                <p className="text-sm text-foreground/60 font-light">Carefully selected spices</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Truck className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Free Shipping</h4>
                <p className="text-sm text-foreground/60 font-light">On orders over $50</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Customer Support</h4>
                <p className="text-sm text-foreground/60 font-light">24/7 assistance</p>
              </div>
            </div>

            <button className="bg-primary text-white px-10 py-4 rounded-full font-semibold hover:bg-primary/90 transition duration-300 shadow-lg hover:shadow-xl">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
