import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "../components/products/ProductCard";
import ProductFilters from "../components/products/ProductFilters";

export default function Products() {
  const getInitialCat = () => new URLSearchParams(window.location.search).get("category") || "all";
  const [category, setCategory] = useState(getInitialCat);
  const [sort, setSort] = useState("-created_date");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c) setCategory(c);
  }, [window.location.search]);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", category, sort],
    queryFn: () =>
      category === "all"
        ? base44.entities.Product.list(sort, 50)
        : base44.entities.Product.filter({ category }, sort, 50),
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100 pt-20 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono text-[#3CB54A] font-semibold tracking-widest uppercase mb-1">
            Product Gallery
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#1B2D6B]">
            All Products
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
          <ProductFilters category={category} setCategory={setCategory} sort={sort} setSort={setSort} />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-100 p-4">
                <Skeleton className="aspect-square rounded-xl mb-4" />
                <Skeleton className="h-4 w-36 mb-2" />
                <Skeleton className="h-3 w-24 mb-3" />
                <Skeleton className="h-5 w-20" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
            <p className="font-display text-xl text-gray-400">No products found</p>
            <p className="text-sm text-gray-400 mt-2">Try selecting a different category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}