"use client"

export default function ShopFilters() {
  return (
    <aside className="w-full md:w-72 bg-white rounded-2xl p-6 shadow-sm">
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Categories</h4>
        <div className="flex flex-col gap-2 text-sm text-foreground/80">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" />
            <span>All</span>
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" />
            <span>Pepper</span>
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" />
            <span>Cinnamon</span>
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" />
            <span>Cardamom</span>
          </label>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Price</h4>
        <div className="flex items-center gap-3 text-sm">
          <input className="w-1/2 px-3 py-2 rounded-md border" placeholder="$min" />
          <input className="w-1/2 px-3 py-2 rounded-md border" placeholder="$max" />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">Sort</h4>
        <select className="w-full rounded-md border px-3 py-2 text-sm">
          <option>Recommended</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>
    </aside>
  )
}
