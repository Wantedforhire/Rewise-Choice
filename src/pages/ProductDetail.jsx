import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { ExternalLink, Star, ArrowLeft, Shield, Truck, RotateCcw, ChevronRight, CheckCircle2, XCircle, GitCompare } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { formatINR } from "@/utils/currency";
import ProductCard from "../components/products/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const [compareProduct, setCompareProduct] = useState(null);
  const [showCompare, setShowCompare] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const list = await base44.entities.Product.filter({ id });
      return list[0];
    },
  });

  const { data: related = [] } = useQuery({
    queryKey: ["related", product?.category],
    queryFn: () => base44.entities.Product.filter({ category: product.category }, "-rating", 8),
    enabled: !!product?.category,
  });

  const otherProducts = related.filter((p) => p.id !== product?.id);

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
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 aspect-square shadow-sm">
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              {product.badge && (
                <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase
                  ${product.badge === "new" ? "bg-[#3CB54A] text-white" :
                    product.badge === "bestseller" ? "bg-[#1B2D6B] text-white" :
                    product.badge === "sale" ? "bg-orange-500 text-white" : "bg-red-500 text-white"}`}>
                  {product.badge}
                </span>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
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
                {formatINR(product.price)}
              </span>
              {product.original_price && (
                <span className="font-body text-lg text-gray-400 line-through">
                  {formatINR(product.original_price)}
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

            {/* Pros & Cons */}
            {(product.pros?.length > 0 || product.cons?.length > 0) && (
              <div className="grid sm:grid-cols-2 gap-4">
                {product.pros?.length > 0 && (
                  <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
                    <h3 className="text-xs font-mono font-bold text-[#3CB54A] uppercase tracking-widest mb-3">✓ Pros</h3>
                    <ul className="space-y-2">
                      {product.pros.map((pro, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700 font-body">
                          <CheckCircle2 className="w-4 h-4 text-[#3CB54A] mt-0.5 shrink-0" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.cons?.length > 0 && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                    <h3 className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-3">✗ Cons</h3>
                    <ul className="space-y-2">
                      {product.cons.map((con, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700 font-body">
                          <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Specs */}
            {product.specs?.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <h3 className="text-xs font-mono text-[#3CB54A] font-semibold tracking-widest uppercase mb-4">Key Specifications</h3>
                <div className="space-y-1">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-gray-500 font-body">{spec.label}</span>
                      <span className="text-sm font-mono font-semibold text-[#1B2D6B]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Amazon Buy Button */}
            <div className="space-y-3">
              <a
                href={product.amazon_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-3 w-full h-14 rounded-xl font-display font-bold tracking-wide text-sm transition-all shadow-md ${
                  product.amazon_url
                    ? "bg-[#FF9900] hover:bg-[#e68a00] text-white"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
                onClick={(e) => !product.amazon_url && e.preventDefault()}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.052-.872-1.238-1.276-1.814-2.106-1.733 1.769-2.961 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.099v-.41c0-.753.06-1.642-.383-2.292-.385-.579-1.124-.818-1.776-.818-1.208 0-2.284.619-2.547 1.903-.054.285-.265.567-.549.582l-3.077-.332c-.259-.058-.546-.267-.472-.663C5.956 2.67 9.024 1.5 11.87 1.5c1.452 0 3.352.387 4.498 1.483C17.687 4.19 17.5 5.81 17.5 7.558v4.328c0 1.302.54 1.873 1.048 2.575.179.252.219.553-.01.74-.603.502-1.674 1.436-2.263 1.96l-.131.066v-.432zm2.47 4.905c-3.975 2.916-9.741 4.469-14.703 4.469C1.979 27.169.5 25.717.5 23.767c0-1.769 1.296-2.83 2.999-2.83 1.083 0 2.217.408 3.086 1.066 1.071.804 1.737 1.944 3.186 1.944 1.458 0 2.949-1.124 4.479-1.124.958 0 1.745.501 1.745 1.53 0 .538-.236.882-.59 1.152z" />
                </svg>
                {product.amazon_url ? "BUY ON AMAZON" : "AMAZON LINK COMING SOON"}
                {product.amazon_url && <ExternalLink className="w-4 h-4" />}
              </a>

              {/* Compare button */}
              {otherProducts.length > 0 && (
                <button
                  onClick={() => setShowCompare(!showCompare)}
                  className="w-full h-11 rounded-xl border border-[#1B2D6B]/30 text-[#1B2D6B] font-display font-semibold text-xs flex items-center justify-center gap-2 hover:bg-[#1B2D6B]/5 transition-all"
                >
                  <GitCompare className="w-4 h-4" />
                  {showCompare ? "HIDE COMPARISON" : "COMPARE WITH SIMILAR"}
                </button>
              )}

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

        {/* Comparison Table */}
        {showCompare && otherProducts.length > 0 && (
          <div className="mt-14 pt-10 border-t border-gray-100">
            <h2 className="font-display font-bold text-2xl text-[#1B2D6B] mb-6">Compare Products</h2>
            <ComparisonTable current={product} others={otherProducts.slice(0, 3)} />
          </div>
        )}

        {/* Related */}
        {otherProducts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-gray-100">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display font-bold text-2xl text-[#1B2D6B]">You May Also Like</h2>
              <Link to="/products" className="text-sm text-gray-400 hover:text-[#1B2D6B] transition-colors">View All →</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {otherProducts.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ComparisonTable({ current, others }) {
  const all = [current, ...others];
  const specLabels = current.specs?.map((s) => s.label) || [];

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#1B2D6B] text-white">
            <th className="text-left px-5 py-4 font-display font-semibold text-xs uppercase tracking-wide w-36">Feature</th>
            {all.map((p) => (
              <th key={p.id} className="px-5 py-4 text-center font-display font-semibold text-xs">
                <div className="flex flex-col items-center gap-1">
                  <img src={p.image_url} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-white/20" />
                  <span className="line-clamp-2 leading-tight">{p.name}</span>
                  {p.id === current.id && <span className="text-[10px] text-[#3CB54A] font-mono">CURRENT</span>}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-100">
            <td className="px-5 py-3 text-gray-500 font-body font-medium">Price</td>
            {all.map((p) => (
              <td key={p.id} className={`px-5 py-3 text-center font-display font-bold ${p.id === current.id ? "text-[#1B2D6B] bg-blue-50" : "text-gray-700"}`}>
                {formatINR(p.price)}
              </td>
            ))}
          </tr>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            <td className="px-5 py-3 text-gray-500 font-body font-medium">Rating</td>
            {all.map((p) => (
              <td key={p.id} className={`px-5 py-3 text-center ${p.id === current.id ? "bg-blue-50" : ""}`}>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="font-mono font-semibold text-gray-700">{p.rating || "—"}</span>
                </div>
              </td>
            ))}
          </tr>
          {specLabels.map((label, idx) => (
            <tr key={label} className={`border-b border-gray-100 ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}>
              <td className="px-5 py-3 text-gray-500 font-body font-medium">{label}</td>
              {all.map((p) => {
                const spec = p.specs?.find((s) => s.label === label);
                return (
                  <td key={p.id} className={`px-5 py-3 text-center font-mono text-xs text-gray-700 ${p.id === current.id ? "bg-blue-50 font-semibold text-[#1B2D6B]" : ""}`}>
                    {spec?.value || "—"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}