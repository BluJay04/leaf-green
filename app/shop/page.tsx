"use client";

import { useState } from "react";
import ProductCard from "@/components/ui/product-card";
import { spices, SpiceCategory } from "@/data/spices";

const categories: { name: string; value: SpiceCategory | "All" }[] = [
  { name: "All Spices", value: "All" },
  { name: "Whole Spices", value: "Whole Spices" },
  { name: "Ground Spices", value: "Ground Spices" },
  { name: "Spice Blends", value: "Blends" },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<SpiceCategory | "All">("All");

  const filteredSpices = selectedCategory === "All" 
    ? spices 
    : spices.filter(spice => spice.category === selectedCategory);

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">Our Spices</h1>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Browse our complete collection of premium, ethically sourced spices. 
            Each product is carefully selected to bring authentic, vibrant flavors to your kitchen.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar / Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h2 className="font-semibold text-lg mb-4 border-b border-border pb-2">Categories</h2>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.value}>
                    <button
                      onClick={() => setSelectedCategory(category.value)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm ${
                        selectedCategory === category.value
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-foreground/70 hover:bg-muted/5 hover:text-foreground"
                      }`}
                    >
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center text-sm text-foreground/70">
              <p>Showing {filteredSpices.length} products</p>
            </div>
            
            {filteredSpices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredSpices.map((spice) => (
                  <ProductCard key={spice.id} spice={spice} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-muted/5 rounded-lg border border-border">
                <p className="text-foreground/60">No products found in this category.</p>
                <button 
                  onClick={() => setSelectedCategory("All")}
                  className="mt-4 text-primary font-medium hover:underline"
                >
                  View all spices
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
