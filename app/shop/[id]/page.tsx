import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ChefHat } from "lucide-react";
import { spices } from "@/data/spices";
import AddToCartButton from "@/components/ui/add-to-cart-button";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Generate static params for all spices
export function generateStaticParams() {
  return spices.map((spice) => ({
    id: spice.id,
  }));
}

export default async function ProductPage({ params }: PageProps) {
  // Await the params object in Next.js 15
  const { id } = await params;
  const spice = spices.find((s) => s.id === id);

  if (!spice) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors mb-8 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Image */}
          <div className="relative aspect-square md:aspect-[4/5] rounded-xl overflow-hidden bg-muted/10 border border-border">
            <Image
              src={spice.imagePlaceholder}
              alt={spice.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2 text-sm text-primary font-medium tracking-wide uppercase">
              {spice.category}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              {spice.name}
            </h1>
            <p className="text-2xl font-medium text-foreground mb-6">
              ${spice.price.toFixed(2)} <span className="text-lg text-foreground/50 font-normal">/ {spice.weight}</span>
            </p>

            <div className="prose prose-stone mb-8 text-foreground/80 leading-relaxed">
              <p>{spice.description}</p>
            </div>

            <div className="border-t border-border pt-8 mb-8 space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <ChefHat className="h-5 w-5 text-primary" /> Flavor Profile
                </h3>
                <p className="text-foreground/80">{spice.flavorProfile}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Pairing Suggestions</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {spice.pairingSuggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-center gap-2 text-foreground/80">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto">
              {/* Client component for interactive cart functionality */}
              <AddToCartButton spice={spice} />

              <div className="mt-6 flex flex-col gap-2 text-sm text-foreground/60">
                <p className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary" /> Organic & Ethically Sourced</p>
                <p className="flex items-center gap-2"><Check className="h-4 w-4 text-secondary" /> Free shipping on orders over $50</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
