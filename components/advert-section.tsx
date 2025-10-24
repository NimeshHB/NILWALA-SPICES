import React from "react"

export default function AdvertSection() {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Discover More</h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-lg overflow-hidden relative min-h-[120px] md:min-h-[160px]">
                        <img
                            src="/baner 1.png"
                            alt="Organic spices"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40" />
                        <div className="absolute left-3 bottom-3 text-white font-semibold text-sm">
                            <span className="px-2 py-1 bg-black/60 rounded">ORGANIC</span>
                        </div>
                    </div>

                    <div className="rounded-lg overflow-hidden relative min-h-[120px] md:min-h-[160px]">
                        <img
                            src="/baner 2.png"
                            alt="Herb blends"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30" />
                        <div className="absolute left-3 bottom-3 text-white font-semibold text-sm">
                            <span className="px-2 py-1 bg-black/60 rounded">HERBS</span>
                        </div>
                    </div>

                    <div className="rounded-lg overflow-hidden relative min-h-[120px] md:min-h-[160px]">
                        <img
                            src="/baner 3.png"
                            alt="Spice mix"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40" />
                        <div className="absolute left-3 bottom-3 text-white font-semibold text-sm">
                            <span className="px-2 py-1 bg-black/60 rounded">SPICES</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
