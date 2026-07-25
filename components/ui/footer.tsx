"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight text-primary">Spicez</span>
            </Link>
            <p className="mt-4 text-sm text-foreground/70">
              Elevating your culinary journey with the finest, sustainably sourced spices from around the globe.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Shop</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/shop?category=whole" className="hover:text-primary transition-colors">Whole Spices</Link></li>
              <li><Link href="/shop?category=ground" className="hover:text-primary transition-colors">Ground Spices</Link></li>
              <li><Link href="/shop?category=blends" className="hover:text-primary transition-colors">Spice Blends</Link></li>
              <li><Link href="/shop?sale=true" className="hover:text-primary transition-colors">Sale</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Company</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/sourcing" className="hover:text-primary transition-colors">Sourcing Practices</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Newsletter</h3>
            <p className="text-sm text-foreground/70 mb-4">
              Subscribe to receive recipes, new arrivals, and exclusive offers.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 px-4 py-2 text-sm border border-border rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary bg-background"
                required
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-r-md hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Spicez. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
