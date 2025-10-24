"use client"

import { products } from "@/lib/products"

export default function ProductCarousel() {
  return (
    <section className="bg-gradient-to-b from-primary/8 to-secondary/8 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="md:col-span-2 lg:col-span-2 bg-white rounded-2xl p-8 flex flex-col justify-between shadow-lg hover:shadow-xl transition duration-300">
            <div>
              <p className="text-xs font-bold text-primary mb-3 tracking-widest uppercase">Featured</p>
              <h3 className="text-3xl font-bold text-foreground mb-6">{products[0].name}</h3>
            </div>
            <img
              src={products[0].image || "/placeholder.svg"}
              alt={products[0].name}
              className="w-full h-48 object-contain mb-6"
            />
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-primary">{products[0].price}</span>
              <button className="text-primary font-semibold hover:text-primary/80 transition duration-200 text-sm">
                Add to Cart
              </button>
            </div>
          </div>

          {products.slice(1, 9).map((product, idx) => (
            <div
              key={`${product.id}-${idx}`}
              className="bg-white rounded-xl p-5 flex flex-col shadow-md hover:shadow-lg transition duration-300 group"
            >
              <div className="bg-muted rounded-lg p-4 mb-4 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-32 object-contain group-hover:scale-110 transition duration-300"
                />
              </div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">{product.name}</h4>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-lg font-bold text-primary">{product.price}</span>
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
                  className="text-xs text-white bg-primary px-3 py-2 rounded-full font-semibold hover:bg-primary/90 transition duration-200"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="border-2 border-foreground text-foreground px-10 py-3 rounded-full font-semibold hover:bg-foreground hover:text-white transition duration-300 uppercase text-sm tracking-wide">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}
