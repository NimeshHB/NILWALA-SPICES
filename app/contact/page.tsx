"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">("idle")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) {
      setStatus("error")
      return
    }
    setStatus("sending")
    // Mock submit delay
    await new Promise((r) => setTimeout(r, 900))
    setStatus("success")
    setName("")
    setEmail("")
    setSubject("")
    setMessage("")
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Contact Us</h1>
            <p className="text-foreground/70 mb-6">Have questions or need help choosing the right spice? Send us a message — we’d love to help.</p>

            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="border border-border rounded-md px-4 py-3 w-full"
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  type="email"
                  className="border border-border rounded-md px-4 py-3 w-full"
                />
              </div>

              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject (optional)"
                className="border border-border rounded-md px-4 py-3 w-full"
              />

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                rows={6}
                className="border border-border rounded-md px-4 py-3 w-full resize-none"
              />

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-full font-semibold hover:bg-primary/90 transition"
                  disabled={status === "sending"}
                >
                  <Send size={16} />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <div className="text-sm text-green-600">Thanks — we received your message.</div>
                )}
                {status === "error" && (
                  <div className="text-sm text-red-600">Please fill in the required fields.</div>
                )}
              </div>
            </form>
          </section>

          <aside className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-lg mb-4">Get in touch</h3>
              <ul className="space-y-3 text-sm text-foreground/80">
                <li className="flex items-start gap-3">
                  <div className="text-primary mt-1"><MapPin size={18} /></div>
                  <div>
                    <div className="font-medium">Visit us</div>
                    <div className="text-xs">123 Spice Lane, Flavor Town</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="text-primary mt-1"><Mail size={18} /></div>
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-xs">info@nilwalaspices.com</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="text-primary mt-1"><Phone size={18} /></div>
                  <div>
                    <div className="font-medium">Phone</div>
                    <div className="text-xs">+1 (555) 123-4567</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <iframe
                title="NILWALA SPICES location"
                src="https://www.google.com/maps?q=Colombo%20Sri%20Lanka&output=embed"
                className="w-full h-56 border-0"
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
