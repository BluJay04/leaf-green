"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

export default function Navbar() {
  const { items, openCart } = useCartStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-primary">Spicez</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/shop" className="transition-colors hover:text-primary">Shop</Link>
          <Link href="/about" className="transition-colors hover:text-primary">Our Story</Link>
          <Link href="/recipes" className="transition-colors hover:text-primary">Recipes</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={openCart}
            className="relative p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border">
          <nav className="flex flex-col p-4 space-y-4 text-sm font-medium">
            <Link href="/shop" className="hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link href="/about" className="hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Our Story</Link>
            <Link href="/recipes" className="hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Recipes</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
