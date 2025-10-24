"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { getCart, clearCart } from "@/lib/cart"
import { CreditCard, Zap, Check, Truck } from "lucide-react"

export default function CartPage() {
  const [items, setItems] = useState<any[]>([])
  const [processing, setProcessing] = useState(false)
  const [name, setName] = useState("")
  const [card, setCard] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "upi" | "cod">("card")
  const [upiId, setUpiId] = useState("")

  useEffect(() => {
    setItems(getCart())
  }, [])

  function refresh() {
    setItems(getCart())
  }

  const total = items.reduce((sum, it) => sum + (parseFloat(String(it.price).replace("$", "")) || 0) * (it.quantity || 1), 0)

  function handlePay(e: React.FormEvent) {
    e.preventDefault()
    setProcessing(true)
    setTimeout(() => {
      clearCart()
      setItems([])
      setProcessing(false)
      alert("Payment successful — thank you for your purchase!")
    }, 1200)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

          {items.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center">Your cart is empty.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="space-y-4">
                  {items.map((it) => (
                    <div key={it.id} className="bg-white rounded-xl p-4 flex items-center gap-4">
                      <img src={it.image || "/placeholder.svg"} alt={it.name} className="w-20 h-20 object-contain" />
                      <div className="flex-1">
                        <div className="font-semibold">{it.name}</div>
                        <div className="text-sm text-foreground/70">Qty: {it.quantity || 1}</div>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => {
                              try {
                                const { updateQuantity } = require("@/lib/cart")
                                updateQuantity(it.id, (it.quantity || 1) - 1)
                                refresh()
                              } catch (e) {
                                console.error(e)
                              }
                            }}
                            className="px-2 py-1 border rounded"
                          >
                            -
                          </button>
                          <button
                            onClick={() => {
                              try {
                                const { updateQuantity } = require("@/lib/cart")
                                updateQuantity(it.id, (it.quantity || 1) + 1)
                                refresh()
                              } catch (e) {
                                console.error(e)
                              }
                            }}
                            className="px-2 py-1 border rounded"
                          >
                            +
                          </button>
                          <button
                            onClick={() => {
                              try {
                                const { removeFromCart } = require("@/lib/cart")
                                removeFromCart(it.id)
                                refresh()
                              } catch (e) {
                                console.error(e)
                              }
                            }}
                            className="px-2 py-1 border rounded text-sm ml-2"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="font-bold">${((parseFloat(String(it.price).replace("$", "")) || 0) * (it.quantity || 1)).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => {
                      clearCart()
                      setItems([])
                    }}
                    className="px-4 py-2 rounded-full border"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              <div>
                <div className="bg-white rounded-2xl p-6">
                  <h3 className="font-semibold mb-4">Payment</h3>

                  <div className="mb-4 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setPaymentMethod("card")}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md border ${paymentMethod === "card" ? "border-primary bg-primary/5" : "border-transparent"}`}
                      aria-pressed={paymentMethod === "card"}
                    >
                      <CreditCard size={16} />
                      Card
                    </button>

                    <button
                      onClick={() => setPaymentMethod("paypal")}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md border ${paymentMethod === "paypal" ? "border-primary bg-primary/5" : "border-transparent"}`}
                      aria-pressed={paymentMethod === "paypal"}
                    >
                      <Zap size={16} />
                      PayPal
                    </button>

                    <button
                      onClick={() => setPaymentMethod("upi")}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md border ${paymentMethod === "upi" ? "border-primary bg-primary/5" : "border-transparent"}`}
                      aria-pressed={paymentMethod === "upi"}
                    >
                      <Check size={16} />
                      UPI
                    </button>

                    <button
                      onClick={() => setPaymentMethod("cod")}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md border ${paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-transparent"}`}
                      aria-pressed={paymentMethod === "cod"}
                    >
                      <Truck size={16} />
                      COD
                    </button>
                  </div>

                  {/* Card form */}
                  {paymentMethod === "card" && (
                    <form onSubmit={handlePay} className="space-y-4">
                      <div>
                        <label className="text-sm">Full name</label>
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          placeholder="Jane Doe"
                        />
                      </div>

                      <div>
                        <label className="text-sm">Card number</label>
                        <input
                          value={card}
                          onChange={(e) => setCard(e.target.value)}
                          required
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          placeholder="4242 4242 4242 4242"
                        />
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="font-bold">Total:</div>
                        <div className="text-2xl font-bold">${total.toFixed(2)}</div>
                      </div>

                      <div>
                        <button
                          type="submit"
                          disabled={processing}
                          className="w-full bg-primary text-white py-2 rounded-full font-semibold"
                        >
                          {processing ? "Processing..." : "Pay with Card"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* PayPal flow (mock) */}
                  {paymentMethod === "paypal" && (
                    <div className="space-y-4">
                      <p className="text-sm text-foreground/70">You'll be redirected to PayPal to complete payment.</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setProcessing(true)
                            setTimeout(() => {
                              clearCart()
                              setItems([])
                              setProcessing(false)
                              alert("Mock PayPal payment successful.")
                            }, 1000)
                          }}
                          className="w-full bg-yellow-500 text-white py-2 rounded-full font-semibold"
                        >
                          {processing ? "Processing..." : "Proceed to PayPal"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* UPI flow */}
                  {paymentMethod === "upi" && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        setProcessing(true)
                        setTimeout(() => {
                          clearCart()
                          setItems([])
                          setProcessing(false)
                          alert("Mock UPI payment successful.")
                        }, 1000)
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-sm">UPI ID</label>
                        <input
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          required
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          placeholder="example@upi"
                        />
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="font-bold">Total:</div>
                        <div className="text-2xl font-bold">${total.toFixed(2)}</div>
                      </div>

                      <div>
                        <button type="submit" disabled={processing} className="w-full bg-green-600 text-white py-2 rounded-full font-semibold">
                          {processing ? "Processing..." : "Pay with UPI"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* COD */}
                  {paymentMethod === "cod" && (
                    <div className="space-y-4">
                      <p className="text-sm text-foreground/70">Pay in cash when the order is delivered.</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setProcessing(true)
                            setTimeout(() => {
                              clearCart()
                              setItems([])
                              setProcessing(false)
                              alert("Order placed with Cash on Delivery.")
                            }, 800)
                          }}
                          className="w-full bg-gray-800 text-white py-2 rounded-full font-semibold"
                        >
                          {processing ? "Placing..." : "Confirm COD Order"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
