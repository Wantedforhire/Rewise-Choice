import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "../products/ProductCard";

export default function FeaturedProducts() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () => base44.entities.Product.filter({ is_featured: true }, "-created_date", 8),
  });

  return (
    <section className="bg-white py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono text-[#3CB54A] font-semibold tracking-widest uppercase mb-2">Featured</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B2D6B]">
              Editor's Recommendations
            </h2>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-body text-gray-400 hover:text-[#1B2D6B] transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-100 p-4">
                <Skeleton className="aspect-square rounded-xl mb-4 bg-gray-100" />
                <Skeleton className="h-4 w-36 mb-2 bg-gray-100" />
                <Skeleton className="h-5 w-20 bg-gray-100" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="font-display text-lg">No featured products yet.</p>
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