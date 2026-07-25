"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Spice } from "@/data/spices";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  spice: Spice;
}

export default function ProductCard({ spice }: ProductCardProps) {
  const { addItem } = useCartStore();

  return (
    <div className="group relative flex flex-col bg-background rounded-lg border border-border overflow-hidden transition-all hover:shadow-lg hover:border-primary/20">
      <Link href={`/shop/${spice.id}`} className="block relative aspect-square overflow-hidden bg-muted/10">
        <Image
          src={spice.imagePlaceholder}
          alt={spice.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-muted font-medium mb-1">{spice.category}</div>
        <Link href={`/shop/${spice.id}`} className="hover:text-primary transition-colors">
          <h3 className="font-serif font-semibold text-lg text-foreground line-clamp-1">{spice.name}</h3>
        </Link>
        <p className="text-sm text-foreground/70 mt-1 line-clamp-2 flex-grow">{spice.description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-foreground/60">{spice.weight}</span>
            <span className="font-medium text-foreground">${spice.price.toFixed(2)}</span>
          </div>
          <button
            onClick={() => addItem(spice)}
            className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label={`Add ${spice.name} to cart`}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
