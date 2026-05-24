import React from "react";

const CATEGORIES = [
  { label: "All", value: "all" },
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
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      <div className="flex flex-wrap gap-2 flex-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`px-4 py-2 rounded-xl text-xs font-display font-semibold border transition-all ${
              category === cat.value
                ? "bg-[#1B2D6B] text-white border-[#1B2D6B]"
                : "bg-white text-gray-600 border-gray-200 hover:border-[#1B2D6B]/40 hover:text-[#1B2D6B]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="px-4 py-2 rounded-xl text-xs font-body border border-gray-200 bg-white text-gray-600 hover:border-[#1B2D6B]/40 focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 cursor-pointer shrink-0"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>Sort: {opt.label}</option>
        ))}
      </select>
    </div>
  );
}