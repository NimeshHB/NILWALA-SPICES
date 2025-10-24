"use client"

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="font-bold mb-6 text-lg tracking-wide">PRODUCTS</h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a href="#" className="hover:text-primary transition duration-200">
                  Black Pepper
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition duration-200">
                  Cinnamon
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition duration-200">
                  Cardamom
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition duration-200">
                  Fennel
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition duration-200">
                  Cloves
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg tracking-wide">CONTACT INFO</h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>Email: info@nilwalaspices.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Spice Lane</li>
              <li>City, State 12345</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg tracking-wide">PAYMENT METHODS</h4>
            <div className="flex gap-3 flex-wrap">
              <div className="w-12 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-bold hover:bg-white/30 transition">
                Visa
              </div>
              <div className="w-12 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-bold hover:bg-white/30 transition">
                MC
              </div>
              <div className="w-12 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-bold hover:bg-white/30 transition">
                PP
              </div>
              <div className="w-12 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-bold hover:bg-white/30 transition">
                AE
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-8 mb-12 pb-12 border-t border-white/10">
          <a href="#" className="text-white/60 hover:text-primary transition duration-200 mt-8">
            <Facebook size={22} />
          </a>
          <a href="#" className="text-white/60 hover:text-primary transition duration-200 mt-8">
            <Instagram size={22} />
          </a>
          <a href="#" className="text-white/60 hover:text-primary transition duration-200 mt-8">
            <Twitter size={22} />
          </a>
          <a href="#" className="text-white/60 hover:text-primary transition duration-200 mt-8">
            <Linkedin size={22} />
          </a>
        </div>

        <div className="text-center text-sm text-white/50 flex flex-col items-center gap-2">
          <img src="/logo1.jpg" alt="NILWALA SPICES logo" className="w-20 h-auto" />
          <p>© 2025 Nimesh H Bandara. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
