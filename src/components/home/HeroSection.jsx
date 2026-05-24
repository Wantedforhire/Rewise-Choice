import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Truck, Star } from "lucide-react";

const LOGO_URL = "https://media.base44.com/images/public/6a120c2031bcc4807aa781b3/e612ba426_FinalLogoRewiseChoice.png";

const HERO_PRODUCTS = [
  { label: "Smartphones", img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80" },
  { label: "Laptops", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80" },
  { label: "Smartwatches", img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#1B2D6B] pt-16">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      {/* Green glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#3CB54A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-[#3CB54A] animate-pulse" />
              <span className="text-xs font-mono text-white/70 tracking-widest uppercase">New Arrivals · 2026</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-6xl leading-[1.05] text-white tracking-tight">
              Find Smarter.<br />
              <span className="text-[#3CB54A]">Buy Wiser.</span>
            </h1>

            <p className="mt-5 text-white/65 font-body text-base sm:text-lg leading-relaxed max-w-lg">
              Premium electronics — smartphones, laptops, smartwatches, and more — all curated for the best value and performance.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/products">
                <button className="flex items-center gap-2 h-12 px-8 rounded-xl bg-[#3CB54A] hover:bg-[#34a343] text-white font-display font-bold tracking-wide text-sm transition-all shadow-lg">
                  SHOP NOW <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link to="/products?category=smartphones">
                <button className="flex items-center gap-2 h-12 px-8 rounded-xl border border-white/25 text-white hover:bg-white/10 font-display font-bold tracking-wide text-sm transition-all">
                  SMARTPHONES
                </button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-5 mt-10 pt-8 border-t border-white/10">
              {[
                { icon: CheckCircle2, label: "Free Shipping $99+" },
                { icon: Shield, label: "2-Year Warranty" },
                { icon: Truck, label: "30-Day Returns" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-[#3CB54A]" />
                  <span className="text-sm text-white/60 font-body">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: product showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Logo card */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl text-center mb-5">
                <img src={LOGO_URL} alt="ReWise Choice" className="h-14 mx-auto mb-4 object-contain" />
                <p className="text-xs font-mono text-gray-400 tracking-widest uppercase">Premium Electronics Store</p>
                <div className="flex items-center justify-center gap-1 mt-3">
                  {Array(5).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  <span className="text-xs text-gray-500 ml-1 font-body">50,000+ happy customers</span>
                </div>
              </div>

              {/* Product thumbnails */}
              <div className="grid grid-cols-3 gap-3">
                {HERO_PRODUCTS.map((p) => (
                  <Link key={p.label} to={`/products?category=${p.label.toLowerCase()}`}>
                    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group">
                      <div className="aspect-square bg-gray-50 overflow-hidden">
                        <img src={p.img} alt={p.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-2 text-center">
                        <p className="text-[11px] font-display font-semibold text-[#1B2D6B]">{p.label}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Stat chips */}
              <div className="grid grid-cols-3 gap-3 mt-3">
                {[
                  { value: "500+", label: "Products" },
                  { value: "50K+", label: "Customers" },
                  { value: "4.9★", label: "Rating" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/10 border border-white/20 rounded-xl py-3 text-center">
                    <p className="font-display font-bold text-white text-base">{s.value}</p>
                    <p className="text-[10px] text-white/50 font-mono">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave transition to white */}
      <div className="relative -mb-1">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}