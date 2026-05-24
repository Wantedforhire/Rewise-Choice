import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const LOGO_URL = "https://media.base44.com/images/public/6a120c2031bcc4807aa781b3/e612ba426_FinalLogoRewiseChoice.png";

const FOOTER_LINKS = {
  Products: [
    { label: "Smartphones", path: "/products?category=smartphones" },
    { label: "Laptops", path: "/products?category=laptops" },
    { label: "Smart Watches", path: "/products?category=smartwatches" },
    { label: "Headphones", path: "/products?category=headphones" },
    { label: "Gaming", path: "/products?category=gaming" },
    { label: "Home Tech", path: "/products?category=home_appliances" },
    { label: "Gadgets", path: "/products?category=gadgets" },
  ],
  Blog: [
    { label: "Tech Reviews", path: "/blog?category=reviews" },
    { label: "Buying Guides", path: "/blog?category=buying_guides" },
    { label: "Tips & Tricks", path: "/blog?category=tips" },
    { label: "Comparisons", path: "/blog?category=comparisons" },
  ],
  Company: [
    { label: "About Us", path: "/" },
    { label: "Careers", path: "/" },
    { label: "Press", path: "/" },
    { label: "Blog", path: "/" },
  ],
  Support: [
    { label: "Help Center", path: "/" },
    { label: "Track Order", path: "/" },
    { label: "Returns & Refunds", path: "/" },
    { label: "Warranty", path: "/" },
    { label: "Contact Us", path: "/" },
  ],
};

const SOCIALS = [
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1B2D6B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="inline-block bg-white rounded-xl px-3 py-2 mb-5">
              <img src={LOGO_URL} alt="ReWise Choice" className="h-10 w-auto object-contain" />
            </div>
            <p className="text-sm text-white/60 font-body leading-relaxed max-w-xs">
              Find Smarter. Buy Wiser. Premium electronics curated for every lifestyle and budget.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#3CB54A]" />
              <span className="text-xs text-white/50 font-body">Trusted by 50,000+ customers worldwide</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <button key={s.label} className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#3CB54A] flex items-center justify-center transition-colors">
                  <s.icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#3CB54A] mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-sm font-body text-white/60 hover:text-white transition-colors flex items-center gap-1 group">
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40 font-body">© {new Date().getFullYear()} ReWise Choice. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-white/40 font-body">
            <Link to="/" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white/70 transition-colors">Terms of Service</Link>
            <Link to="/" className="hover:text-white/70 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}