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
    <section className="bg-white py-10 px-4 sm:px-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMOS.map((promo, i) => (
            <motion.div
              key={promo.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#1B2D6B]/8 flex items-center justify-center shrink-0">
                <promo.icon className="w-5 h-5 text-[#1B2D6B]" />
              </div>
              <div>
                <p className="font-display font-semibold text-sm text-[#1B2D6B]">{promo.label}</p>
                <p className="text-xs font-body text-gray-400 mt-0.5">{promo.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}