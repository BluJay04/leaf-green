import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, Globe, Heart } from "lucide-react";
import ProductCard from "@/components/ui/product-card";
import { spices } from "@/data/spices";

export default function Home() {
  const featuredSpices = spices.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop"
            alt="Colorful array of spices"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Elevate Your Culinary Journey
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-white/90">
            Discover our curated collection of premium global spices, sustainably sourced and meticulously selected to transform your everyday meals into extraordinary experiences.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-md font-medium transition-all hover:gap-4"
          >
            Shop Now <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">Featured Spices</h2>
              <p className="text-foreground/70 max-w-xl">
                Our most sought-after ingredients, beloved by chefs and home cooks alike for their vibrant flavors and unparalleled quality.
              </p>
            </div>
            <Link href="/shop" className="text-primary hover:text-primary/80 font-medium flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredSpices.map((spice) => (
              <ProductCard key={spice.id} spice={spice} />
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing Section */}
      <section className="py-24 bg-muted text-muted-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-16 text-white">Our Commitment to Quality</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-background/10 flex items-center justify-center mb-6">
                <Leaf className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Organic & Pure</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                We believe in the power of nature. Our spices are 100% organic, free from artificial preservatives, colors, or anti-caking agents.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-background/10 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Directly Sourced</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                We travel the globe to partner directly with small-scale farmers, ensuring the freshest harvests reach your kitchen faster.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-background/10 flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Fair Trade</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Ethical practices are at our core. We guarantee fair wages and safe working conditions for every community we work with.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
