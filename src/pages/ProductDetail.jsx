import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { ShoppingCart, Star, ArrowLeft, Shield, Truck, RotateCcw, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import ProductCard from "../components/products/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [qty, setQty] = useState(1);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const list = await base44.entities.Product.filter({ id });
      return list[0];
    },
  });

  const { data: related = [] } = useQuery({
    queryKey: ["related", product?.category],
    queryFn: () => base44.entities.Product.filter({ category: product.category }, "-rating", 5),
    enabled: !!product?.category,
  });

  const addToCart = async () => {
    setAdding(true);
    await base44.entities.CartItem.create({
      product_id: product.id,
      product_name: product.name,
      product_image: product.image_url,
      price: product.price,
      quantity: qty,
    });
    queryClient.invalidateQueries({ queryKey: ["cart"] });
    toast.success(`${product.name} added to cart!`);
    setAdding(false);
  };

  if (isLoading) {
    return (
      <div className="pt-24 pb-16 px-4 sm:px-6 max-w-7xl mx-auto bg-white min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 mt-4">
          <Skeleton className="aspect-square rounded-3xl" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-24 pb-16 text-center bg-white min-h-screen">
        <p className="font-display text-xl text-gray-400">Product not found</p>
        <Link to="/products" className="text-[#1B2D6B] text-sm mt-4 inline-flex items-center gap-1 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to products
        </Link>
      </div>
    );
  }

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-xs text-gray-400 font-body flex-wrap">
          <Link to="/" className="hover:text-[#1B2D6B] transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/products" className="hover:text-[#1B2D6B] transition-colors">Products</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="capitalize text-gray-500">{product.category?.replace("_", " ")}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#1B2D6B] font-medium truncate max-w-[160px]">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 aspect-square shadow-sm">
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              {product.badge && (
                <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase
                  ${product.badge === "new" ? "bg-[#3CB54A] text-white" :
                    product.badge === "bestseller" ? "bg-[#1B2D6B] text-white" :
                    product.badge === "sale" ? "bg-orange-500 text-white" :
                    "bg-red-500 text-white"}`}>
                  {product.badge}
                </span>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-mono text-[#3CB54A] font-semibold uppercase tracking-widest mb-2 capitalize">
                {product.category?.replace("_", " ")}
              </p>
              <h1 className="font-display font-bold text-2xl sm:text-3xl xl:text-4xl tracking-tight text-[#1B2D6B]">
                {product.name}
              </h1>
              {product.short_description && (
                <p className="text-gray-500 font-body mt-2">{product.short_description}</p>
              )}
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                  ))}
                </div>
                <span className="text-sm font-mono text-gray-500">{product.rating}/5</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-gray-100">
              <span className="font-display font-bold text-3xl text-[#1B2D6B]">
                ${product.price?.toLocaleString()}
              </span>
              {product.original_price && (
                <span className="font-body text-lg text-gray-400 line-through">
                  ${product.original_price.toLocaleString()}
                </span>
              )}
              {discount > 0 && (
                <span className="text-xs font-mono text-[#3CB54A] bg-[#3CB54A]/10 px-2 py-1 rounded-md font-semibold">
                  SAVE {discount}%
                </span>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-gray-600 font-body leading-relaxed text-sm">{product.description}</p>
            )}

            {/* Specs */}
            {product.specs?.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <h3 className="text-xs font-mono text-[#3CB54A] font-semibold tracking-widest uppercase mb-4">
                  Key Specifications
                </h3>
                <div className="space-y-2">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-gray-500 font-body">{spec.label}</span>
                      <span className="text-sm font-mono font-semibold text-[#1B2D6B]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + Add to cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 text-lg font-mono text-gray-500 hover:text-[#1B2D6B] hover:bg-gray-100 transition-colors">−</button>
                  <span className="px-5 py-3 text-sm font-mono font-bold text-[#1B2D6B] border-x border-gray-200">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-4 py-3 text-lg font-mono text-gray-500 hover:text-[#1B2D6B] hover:bg-gray-100 transition-colors">+</button>
                </div>
                <button
                  onClick={addToCart}
                  disabled={adding}
                  className="flex-1 flex items-center justify-center gap-2 h-12 rounded-xl bg-[#1B2D6B] hover:bg-[#162460] text-white font-display font-bold tracking-wide text-sm transition-all shadow-md disabled:opacity-70"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {adding ? "ADDING..." : "ADD TO CART"}
                </button>
              </div>

              {/* Trust signals */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, label: "Free Shipping" },
                  { icon: Shield, label: "2-Year Warranty" },
                  { icon: RotateCcw, label: "30-Day Return" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-1.5 py-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
                    <item.icon className="w-4 h-4 text-[#3CB54A]" />
                    <span className="text-[10px] font-body text-gray-500 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.filter(p => p.id !== product.id).length > 0 && (
          <div className="mt-20 pt-12 border-t border-gray-100">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display font-bold text-2xl text-[#1B2D6B]">You May Also Like</h2>
              <Link to="/products" className="text-sm text-gray-400 hover:text-[#1B2D6B] transition-colors">View All →</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.filter(p => p.id !== product.id).slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}