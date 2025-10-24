"use client"

import ShopProductCard from "@/components/shop-product-card"
import { products } from "@/lib/products"

export default function FeaturedProducts() {
  const featured = products.slice(0, 9)

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-bold text-primary mb-3 tracking-widest uppercase">Featured</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Popular Picks</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ShopProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <a href="/shop" className="text-primary font-semibold hover:underline">
            View all products
          </a>
        </div>
      </div>
    </section>
  )
}
