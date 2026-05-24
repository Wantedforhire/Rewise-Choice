import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQueryClient } from "@tanstack/react-query";

const BADGE_STYLES = {
  new: "bg-accent text-white",
  bestseller: "bg-primary text-white",
  limited: "bg-red-500 text-white",
  sale: "bg-green-600 text-white",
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
    setAdding(false);
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group card-hover ${featured ? "sm:col-span-2 sm:row-span-2" : ""}`}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative rounded-2xl bg-white border border-border overflow-hidden transition-all duration-300 group-hover:border-primary/30">
          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase ${BADGE_STYLES[product.badge] || "bg-secondary text-foreground"}`}>
              {product.badge}
            </span>
          )}

          {/* Image */}
          <div className={`relative overflow-hidden bg-secondary/60 ${featured ? "aspect-[4/3]" : "aspect-square"}`}>
            <img
              src={isHovered && product.hover_image_url ? product.hover_image_url : product.image_url}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Quick actions overlay */}
            <motion.div
              initial={false}
              animate={{ y: isHovered ? 0 : 12, opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-3 left-3 right-3 flex gap-2"
            >
              <button
                onClick={addToCart}
                disabled={adding}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/90 backdrop-blur-sm font-display font-bold text-xs text-primary hover:bg-primary hover:text-white transition-all shadow-md"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                {adding ? "ADDING..." : "QUICK ADD"}
              </button>
              <Link
                to={`/product/${product.id}`}
                onClick={(e) => e.stopPropagation()}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm hover:bg-accent hover:text-white transition-all shadow-md text-foreground"
              >
                <Eye className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            {product.short_description && (
              <p className="text-xs text-muted-foreground mt-1 font-body line-clamp-1">
                {product.short_description}
              </p>
            )}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono font-bold text-base text-primary">
                  ${product.price?.toLocaleString()}
                </span>
                {product.original_price && (
                  <span className="font-mono text-xs text-muted-foreground line-through">
                    ${product.original_price.toLocaleString()}
                  </span>
                )}
              </div>
              {product.rating && (
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-mono text-muted-foreground">{product.rating}</span>
                </div>
              )}
            </div>
            {discount > 0 && (
              <span className="inline-block mt-2 text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-md font-semibold">
                SAVE {discount}%
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}