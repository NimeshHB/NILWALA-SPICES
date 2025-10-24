"use client"

export default function ShopProductCard({ product }: { product: { id: number; name: string; price: string; image?: string } }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition duration-200 flex flex-col">
      <div className="bg-muted rounded-xl p-4 mb-4 flex items-center justify-center overflow-hidden">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-40 object-contain" />
      </div>

      <div className="flex-1">
        <h3 className="text-sm font-semibold text-foreground mb-2">{product.name}</h3>
        <p className="text-primary font-bold text-lg">{product.price}</p>
      </div>

      <div className="mt-4">
        <button
          onClick={() => {
            try {
              // dynamic import to avoid SSR issues
              // eslint-disable-next-line @typescript-eslint/no-var-requires
              const { addToCart } = require("@/lib/cart")
              addToCart(product)
              // open cart in new tab/window
              window.open("/cart", "_blank")
            } catch (e) {
              console.error(e)
            }
          }}
          className="w-full bg-primary text-white py-2 rounded-full text-sm font-semibold hover:bg-primary/90"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
