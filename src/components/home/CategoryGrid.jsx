import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Laptop, Watch, Headphones, Gamepad2, Home, Cpu } from "lucide-react";

const CATEGORIES = [
  { name: "Smartphones", slug: "smartphones", icon: Smartphone },
  { name: "Laptops", slug: "laptops", icon: Laptop },
  { name: "Smart Watches", slug: "smartwatches", icon: Watch },
  { name: "Headphones", slug: "headphones", icon: Headphones },
  { name: "Gaming", slug: "gaming", icon: Gamepad2 },
  { name: "Home Tech", slug: "home_appliances", icon: Home },
  { name: "Gadgets", slug: "gadgets", icon: Cpu },
];

export default function CategoryGrid() {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono text-[#3CB54A] font-semibold tracking-widest uppercase mb-2">Browse</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B2D6B]">Shop By Category</h2>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm text-gray-400 hover:text-[#1B2D6B] transition-colors">
            All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center p-5 rounded-2xl bg-white border border-gray-100 hover:border-[#1B2D6B]/30 hover:shadow-md transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1B2D6B]/7 flex items-center justify-center mb-3 group-hover:bg-[#1B2D6B] transition-colors">
                  <cat.icon className="w-5 h-5 text-[#1B2D6B] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-xs text-gray-700 group-hover:text-[#1B2D6B] transition-colors">{cat.name}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}