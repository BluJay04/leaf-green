"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Spice } from "@/data/spices";
import { useCartStore } from "@/store/cartStore";

interface AddToCartButtonProps {
  spice: Spice;
}

export default function AddToCartButton({ spice }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem(spice, quantity);
    setQuantity(1); // Reset after adding
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      <div className="flex items-center border border-border rounded-md h-12 w-full sm:w-32">
        <button 
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="flex-1 flex justify-center items-center h-full text-foreground/70 hover:text-foreground transition-colors"
          disabled={quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-12 text-center font-medium">{quantity}</span>
        <button 
          onClick={() => setQuantity(quantity + 1)}
          className="flex-1 flex justify-center items-center h-full text-foreground/70 hover:text-foreground transition-colors"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      
      <button 
        onClick={handleAddToCart}
        className="flex-1 h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-md flex items-center justify-center gap-2 transition-colors"
      >
        <ShoppingBag className="h-5 w-5" />
        Add to Cart - ${(spice.price * quantity).toFixed(2)}
      </button>
    </div>
  );
}
