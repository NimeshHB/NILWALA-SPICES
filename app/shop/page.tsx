import Header from "@/components/header"
import Footer from "@/components/footer"
import ShopHero from "@/components/shop-hero"
import ShopFilters from "@/components/shop-filters"
import ShopProductCard from "@/components/shop-product-card"
import { products } from "@/lib/products"

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ShopHero />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <ShopFilters />
            </div>

            <div className="md:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ShopProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
