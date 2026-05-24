import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const BADGE_STYLES = {
  new: "bg-[#3CB54A] text-white",
  bestseller: "bg-[#1B2D6B] text-white",
  limited: "bg-red-500 text-white",
  sale: "bg-orange-500 text-white",
};

export default function ProductCard({ product, featured = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const [adding, setAdding] = useState(false);
  const queryClient = useQueryClient();

  const addToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    await base44.entities.CartItem.create({
      product_id: product.id,
      product_name: product.name,
      product_image: product.image_url,
      price: product.price,
      quantity: 1,
    });
    queryClient.invalidateQueries({ queryKey: ["cart"] });
    toast.success("Added to cart!");
    setAdding(false);
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={featured ? "sm:col-span-2 sm:row-span-2" : ""}
    >
      <Link to={`/product/${product.id}`} className="block group">
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:border-[#1B2D6B]/15">
          {/* Image */}
          <div className={`relative overflow-hidden bg-gray-50 ${featured ? "aspect-[4/3]" : "aspect-square"}`}>
            {product.badge && (
              <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase ${BADGE_STYLES[product.badge] || "bg-gray-200 text-gray-700"}`}>
                {product.badge}
              </span>
            )}
            <img
              src={isHovered && product.hover_image_url ? product.hover_image_url : product.image_url}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Hover overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`} />
            {/* Quick actions */}
            <motion.div
              animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-3 left-3 right-3 flex gap-2"
            >
              <button
                onClick={addToCart}
                disabled={adding}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white font-display font-bold text-xs text-[#1B2D6B] hover:bg-[#1B2D6B] hover:text-white transition-all shadow-md disabled:opacity-70"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                {adding ? "ADDING..." : "QUICK ADD"}
              </button>
              <Link
                to={`/product/${product.id}`}
                onClick={(e) => e.stopPropagation()}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-[#1B2D6B] hover:bg-[#3CB54A] hover:text-white transition-all shadow-md"
              >
                <Eye className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="font-display font-semibold text-sm text-gray-800 group-hover:text-[#1B2D6B] transition-colors line-clamp-1">
              {product.name}
            </h3>
            {product.short_description && (
              <p className="text-xs text-gray-400 mt-1 font-body line-clamp-1">{product.short_description}</p>
            )}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-base text-[#1B2D6B]">
                  ${product.price?.toLocaleString()}
                </span>
                {product.original_price && (
                  <span className="text-xs text-gray-400 line-through font-body">
                    ${product.original_price.toLocaleString()}
                  </span>
                )}
              </div>
              {product.rating && (
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-gray-500 font-mono">{product.rating}</span>
                </div>
              )}
            </div>
            {discount > 0 && (
              <span className="inline-block mt-2 text-[10px] font-mono text-[#3CB54A] bg-[#3CB54A]/10 px-2 py-0.5 rounded-md font-semibold">
                SAVE {discount}%
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}