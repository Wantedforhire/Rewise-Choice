import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { ArrowUpRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "../products/ProductCard";

export default function FeaturedProducts() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () => base44.entities.Product.filter({ is_featured: true }, "-created_date", 8),
  });

  return (
    <section className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-mono text-accent font-semibold tracking-widest uppercase mb-2">
              Featured Picks
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
              Editor's <span className="text-primary">Recommendations</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden sm:flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-primary transition-colors"
          >
            View All <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="rounded-2xl bg-white border border-border p-4">
                <Skeleton className="aspect-square rounded-xl mb-4" />
                <Skeleton className="h-4 w-36 mb-2" />
                <Skeleton className="h-3 w-24 mb-3" />
                <Skeleton className="h-5 w-20" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="font-display text-lg">No featured products yet.</p>
            <p className="text-sm mt-2">Add products and mark them as featured to show them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} featured={i === 0} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}