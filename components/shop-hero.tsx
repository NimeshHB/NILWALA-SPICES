"use client"

import Link from "next/link"

export default function ShopHero() {
  return (
    <section className="bg-gradient-to-b from-primary/6 to-secondary/6 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold text-primary mb-2 uppercase">Shop</p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">All Products</h1>
            <p className="text-foreground/70 mt-2">Browse our curated selection of premium spices.</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <form className="flex items-center w-full md:w-auto bg-white rounded-full shadow-sm overflow-hidden">
              <input
                aria-label="Search products"
                placeholder="Search spices, e.g. cinnamon"
                className="px-4 py-3 w-full text-sm bg-transparent outline-none"
              />
              <button type="submit" className="bg-primary text-white px-4 py-3 text-sm font-semibold">
                Search
              </button>
            </form>

            <Link
              href="/shop"
              className="hidden md:inline-block bg-foreground text-white px-4 py-3 rounded-full font-semibold hover:opacity-95"
            >
              View All
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
