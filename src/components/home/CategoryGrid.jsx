import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Laptop, Watch, Headphones, Gamepad2, Home, Cpu } from "lucide-react";

const CATEGORIES = [
  { name: "Smartphones", slug: "smartphones", icon: Smartphone, color: "bg-primary/10 text-primary" },
  { name: "Laptops", slug: "laptops", icon: Laptop, color: "bg-accent/10 text-accent" },
  { name: "Smart Watches", slug: "smartwatches", icon: Watch, color: "bg-primary/10 text-primary" },
  { name: "Headphones", slug: "headphones", icon: Headphones, color: "bg-accent/10 text-accent" },
  { name: "Gaming", slug: "gaming", icon: Gamepad2, color: "bg-primary/10 text-primary" },
  { name: "Home Tech", slug: "home_appliances", icon: Home, color: "bg-accent/10 text-accent" },
  { name: "Gadgets", slug: "gadgets", icon: Cpu, color: "bg-primary/10 text-primary" },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-mono text-accent font-semibold tracking-widest uppercase mb-2">
              Browse Categories
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
              Shop By <span className="text-primary">Category</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden sm:flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-primary transition-colors"
          >
            All Products <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center p-5 rounded-2xl bg-white border border-border hover:border-primary/40 hover:shadow-md transition-all duration-300 text-center"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${cat.color}`}>
                  <cat.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-xs text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}