export type SpiceCategory = "Whole Spices" | "Ground Spices" | "Blends";

export interface Spice {
  id: string;
  name: string;
  description: string;
  weight: string;
  price: number;
  imagePlaceholder: string; // We'll use a color or a generic URL for now
  category: SpiceCategory;
  flavorProfile: string;
  pairingSuggestions: string[];
}

export const spices: Spice[] = [
  {
    id: "saffron-threads",
    name: "Premium Saffron Threads",
    description: "Hand-harvested saffron threads offering a deep, floral aroma and vibrant golden hue. The crown jewel of any spice cabinet.",
    weight: "2g",
    price: 24.99,
    imagePlaceholder: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop",
    category: "Whole Spices",
    flavorProfile: "Floral, earthy, slightly sweet.",
    pairingSuggestions: ["Paella", "Risotto", "Persian Rice", "Seafood"],
  },
  {
    id: "smoked-paprika",
    name: "Spanish Smoked Paprika",
    description: "Slow-roasted over oak wood fires, this paprika delivers a rich, smoky flavor and striking red color.",
    weight: "50g",
    price: 8.99,
    imagePlaceholder: "https://images.unsplash.com/photo-1627961226065-9856cc1b9136?q=80&w=2070&auto=format&fit=crop",
    category: "Ground Spices",
    flavorProfile: "Smoky, sweet, robust.",
    pairingSuggestions: ["Roasted potatoes", "Grilled meats", "Stews", "Deviled eggs"],
  },
  {
    id: "ceylon-cinnamon",
    name: "True Ceylon Cinnamon",
    description: "Delicate and naturally sweet, our Ceylon cinnamon is sourced directly from Sri Lanka. Often referred to as 'true cinnamon'.",
    weight: "40g",
    price: 11.50,
    imagePlaceholder: "https://images.unsplash.com/photo-1610488059045-88151cb14b0b?q=80&w=2070&auto=format&fit=crop",
    category: "Ground Spices",
    flavorProfile: "Sweet, warm, delicate.",
    pairingSuggestions: ["Oatmeal", "Baking", "Coffee", "Curries"],
  },
  {
    id: "black-cardamom",
    name: "Smoked Black Cardamom",
    description: "Bold and intensely smoky, these large pods add a savory depth to hearty dishes.",
    weight: "45g",
    price: 10.99,
    imagePlaceholder: "https://images.unsplash.com/photo-1620986790928-86d482594e5e?q=80&w=2070&auto=format&fit=crop",
    category: "Whole Spices",
    flavorProfile: "Smoky, camphoraceous, bold.",
    pairingSuggestions: ["Pho broth", "Lentil stews", "Biryani"],
  },
  {
    id: "garam-masala",
    name: "Artisanal Garam Masala",
    description: "A warming blend of toasted spices roasted in small batches to preserve their essential oils.",
    weight: "60g",
    price: 13.99,
    imagePlaceholder: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop", // Reusing image placeholder for now
    category: "Blends",
    flavorProfile: "Warm, aromatic, slightly peppery.",
    pairingSuggestions: ["Chicken tikka", "Roasted vegetables", "Dals"],
  },
  {
    id: "tellicherry-peppercorns",
    name: "Tellicherry Black Peppercorns",
    description: "The highest grade of black pepper, left on the vine longer for a deeper, more complex fruitiness.",
    weight: "75g",
    price: 9.99,
    imagePlaceholder: "https://images.unsplash.com/photo-1627961226065-9856cc1b9136?q=80&w=2070&auto=format&fit=crop",
    category: "Whole Spices",
    flavorProfile: "Pungent, citrusy, complex.",
    pairingSuggestions: ["Steaks", "Cacio e Pepe", "Salads"],
  },
  {
    id: "sumac",
    name: "Wild Foraged Sumac",
    description: "A vibrant, tart spice that adds a burst of citrusy brightness to any dish without the liquid of lemon juice.",
    weight: "50g",
    price: 8.50,
    imagePlaceholder: "https://images.unsplash.com/photo-1610488059045-88151cb14b0b?q=80&w=2070&auto=format&fit=crop",
    category: "Ground Spices",
    flavorProfile: "Tart, fruity, astringent.",
    pairingSuggestions: ["Hummus", "Fattoush salad", "Grilled chicken", "Roasted onions"],
  },
  {
    id: "zaatar",
    name: "Classic Za'atar Blend",
    description: "An herbaceous and nutty blend of wild thyme, toasted sesame seeds, and sumac. Essential for Middle Eastern cooking.",
    weight: "55g",
    price: 12.99,
    imagePlaceholder: "https://images.unsplash.com/photo-1620986790928-86d482594e5e?q=80&w=2070&auto=format&fit=crop",
    category: "Blends",
    flavorProfile: "Herbal, nutty, tangy.",
    pairingSuggestions: ["Flatbreads", "Labneh", "Roasted carrots", "Eggs"],
  }
];
