"use client"

import Link from "next/link"
import { Menu, X, Facebook, Instagram, Twitter, Linkedin } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-1 shadow-sm">
              <div className="w-14 h-14 -m-1 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
                <img src="/logo1.jpg" alt="NILWALA SPICES logo" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-foreground tracking-wide">NILWALA</p>
              <p className="text-xs font-semibold text-primary">SPICES</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition duration-200">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition duration-200">
              About
            </Link>
            <Link href="/shop" className="text-sm font-medium text-foreground hover:text-primary transition duration-200">
              Products
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition duration-200">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a href="#" className="text-foreground/60 hover:text-primary transition duration-200">
              <Facebook size={18} />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition duration-200">
              <Instagram size={18} />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition duration-200">
              <Twitter size={18} />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition duration-200">
              <Linkedin size={18} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary">
              About
            </Link>
            <Link href="/shop" className="text-sm font-medium text-foreground hover:text-primary">
              Products
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary">
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
