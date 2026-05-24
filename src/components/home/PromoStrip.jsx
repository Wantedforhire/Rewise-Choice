import React from "react";
import { motion } from "framer-motion";
import { Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const PROMOS = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over $99" },
  { icon: Shield, label: "2-Year Warranty", desc: "Full coverage guarantee" },
  { icon: RotateCcw, label: "30-Day Returns", desc: "Hassle-free policy" },
  { icon: Headphones, label: "24/7 Support", desc: "Expert help anytime" },
];

export default function PromoStrip() {
  return (
    <section className="py-10 px-4 sm:px-6 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMOS.map((promo, i) => (
            <motion.div
              key={promo.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                <promo.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-display font-semibold text-sm text-foreground">{promo.label}</p>
                <p className="text-xs font-body text-muted-foreground mt-0.5">{promo.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}