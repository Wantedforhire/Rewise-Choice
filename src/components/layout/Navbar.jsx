import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_URL = "https://media.base44.com/images/public/6a120c2031bcc4807aa781b3/e612ba426_FinalLogoRewiseChoice.png";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "All Products", path: "/products" },
  { label: "Smartphones", path: "/products?category=smartphones" },
  { label: "Laptops", path: "/products?category=laptops" },
  { label: "Gaming", path: "/products?category=gaming" },
  { label: "Blog", path: "/blog" },
];

export default function Navbar({ cartCount = 0, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${scrolled ? "shadow-md" : "border-b border-gray-100"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img src={LOGO_URL} alt="ReWise Choice" className="h-9 sm:h-11 w-auto object-contain" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`px-4 py-2 text-sm font-body font-medium rounded-lg transition-all duration-200 ${
                location.pathname === link.path && !link.path.includes("?")
                  ? "text-[#1B2D6B] font-semibold bg-[#1B2D6B]/5"
                  : "text-gray-600 hover:text-[#1B2D6B] hover:bg-gray-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-1">
          <button className="p-2.5 rounded-lg text-gray-500 hover:text-[#1B2D6B] hover:bg-gray-50 transition-all">
            <Search className="w-5 h-5" />
          </button>
          <button onClick={onCartClick} className="relative p-2.5 rounded-lg text-gray-500 hover:text-[#1B2D6B] hover:bg-gray-50 transition-all">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#3CB54A] text-white text-[10px] font-bold rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          <button className="md:hidden p-2.5 rounded-lg text-gray-500" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link key={link.label} to={link.path} className="px-4 py-3 text-sm font-body text-gray-600 hover:text-[#1B2D6B] hover:bg-gray-50 rounded-lg transition-all">
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}