import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "../components/products/ProductCard";
import ProductFilters from "../components/products/ProductFilters";

export default function Products() {
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("category") || "all";

  const [category, setCategory] = useState(initialCat);
  const [sort, setSort] = useState("-created_date");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category");
    if (c) setCategory(c);
  }, [window.location.search]);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", category, sort],
    queryFn: () => {
      if (category === "all") {
        return base44.entities.Product.list(sort, 50);
      }
      return base44.entities.Product.filter({ category }, sort, 50);
    },
  });

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 bg-secondary/30 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-mono text-accent font-semibold tracking-widest uppercase mb-2">
            Product Gallery
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
            All <span className="text-primary">Products</span>
          </h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            {isLoading ? "Loading..." : `${products.length} products available`}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-border mb-6">
          <ProductFilters
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
          />
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="rounded-2xl bg-white border border-border p-4">
                <Skeleton className="aspect-square rounded-xl mb-4" />
                <Skeleton className="h-4 w-36 mb-2" />
                <Skeleton className="h-3 w-24 mb-3" />
                <Skeleton className="h-5 w-20" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-border">
            <p className="font-display text-xl text-muted-foreground">No products found</p>
            <p className="text-sm text-muted-foreground mt-2">Try selecting a different category</p>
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