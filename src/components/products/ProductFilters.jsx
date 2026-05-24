import React from "react";

const CATEGORIES = [
  { label: "All Products", value: "all" },
  { label: "Smartphones", value: "smartphones" },
  { label: "Laptops", value: "laptops" },
  { label: "Smart Watches", value: "smartwatches" },
  { label: "Headphones", value: "headphones" },
  { label: "Gaming", value: "gaming" },
  { label: "Home Tech", value: "home_appliances" },
  { label: "Gadgets", value: "gadgets" },
];

const SORT_OPTIONS = [
  { label: "Newest", value: "-created_date" },
  { label: "Price: Low → High", value: "price" },
  { label: "Price: High → Low", value: "-price" },
  { label: "Top Rated", value: "-rating" },
];

export default function ProductFilters({ category, setCategory, sort, setSort }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 flex-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`px-4 py-2 rounded-xl text-xs font-display font-semibold transition-all border ${
              category === cat.value
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-white text-foreground border-border hover:border-primary/40 hover:text-primary"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="px-4 py-2 rounded-xl text-xs font-body border border-border bg-white text-foreground hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shrink-0 cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            Sort: {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}