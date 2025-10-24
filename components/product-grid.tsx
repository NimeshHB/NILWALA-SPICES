"use client"

import { products } from "@/lib/products"

export default function ProductGrid() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-primary mb-3 tracking-widest uppercase">Our Selection</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Premium Spice Collection</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="bg-muted rounded-2xl p-8 mb-5 overflow-hidden shadow-sm hover:shadow-md transition duration-300">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-contain group-hover:scale-110 transition duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{product.name}</h3>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-primary">{product.price}</span>
                <button
                  onClick={() => {
                    try {
                      const { addToCart } = require("@/lib/cart")
                      addToCart(product)
                      window.open("/cart", "_blank")
                    } catch (e) {
                      console.error(e)
                    }
                  }}
                  className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition duration-300 shadow-md hover:shadow-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
