import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Shield, Truck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_URL = "https://media.base44.com/images/public/6a120c2031bcc4807aa781b3/e612ba426_FinalLogoRewiseChoice.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-primary via-navy-light to-primary/90 pt-20">
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Radial glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              <span className="text-xs font-mono text-white/80 tracking-widest uppercase">
                New Arrivals · 2026 Collection
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] tracking-tight leading-[1.0] text-white">
              Find Smarter.
              <br />
              <span className="text-accent">Buy Wiser.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/70 font-body max-w-lg leading-relaxed">
              Discover premium electronics — smartphones, laptops, smartwatches, and more — all curated for the best value and performance.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/products">
                <Button
                  size="lg"
                  className="font-display font-bold tracking-wide gap-2 h-12 px-8 bg-accent hover:bg-accent/90 text-white shadow-lg glow-green"
                >
                  SHOP NOW <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/products?category=smartphones">
                <Button
                  variant="outline"
                  size="lg"
                  className="font-display font-bold tracking-wide h-12 px-8 border-white/30 text-white hover:bg-white/10 hover:border-white/50 bg-transparent"
                >
                  VIEW SMARTPHONES
                </Button>
              </Link>
            </div>

            {/* Trust bullets */}
            <div className="flex flex-wrap gap-5 mt-10 pt-8 border-t border-white/10">
              {[
                { icon: CheckCircle2, label: "Free Shipping on $99+" },
                { icon: Shield, label: "2-Year Warranty" },
                { icon: Truck, label: "30-Day Returns" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-accent" />
                  <span className="text-sm text-white/70 font-body">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side: Logo + visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex flex-col items-center justify-center gap-8"
          >
            {/* Large logo display */}
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-white/5 rounded-3xl blur-2xl" />
              <div className="relative bg-white rounded-3xl p-10 shadow-2xl text-center">
                <img
                  src={LOGO_URL}
                  alt="ReWise Choice"
                  className="w-full max-w-xs mx-auto"
                />
                <p className="mt-4 text-xs font-mono text-foreground/40 tracking-widest uppercase">
                  Premium Electronics Store
                </p>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="flex gap-4 w-full">
              {[
                { value: "500+", label: "Products" },
                { value: "50K+", label: "Happy Customers" },
                { value: "4.9★", label: "Rating" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex-1 bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl p-4 text-center"
                >
                  <p className="font-display font-bold text-xl text-white">{stat.value}</p>
                  <p className="text-xs font-mono text-white/60 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}