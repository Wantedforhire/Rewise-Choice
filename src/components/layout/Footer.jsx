import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle } from "lucide-react";

const LOGO_URL = "https://media.base44.com/images/public/6a120c2031bcc4807aa781b3/e612ba426_FinalLogoRewiseChoice.png";

const FOOTER_LINKS = {
  Products: [
    { label: "Smartphones", path: "/products?category=smartphones" },
    { label: "Laptops", path: "/products?category=laptops" },
    { label: "Smart Watches", path: "/products?category=smartwatches" },
    { label: "Headphones", path: "/products?category=headphones" },
    { label: "Gaming", path: "/products?category=gaming" },
    { label: "Home Tech", path: "/products?category=home_appliances" },
  ],
  Company: [
    { label: "About Us", path: "/" },
    { label: "Careers", path: "/" },
    { label: "Press", path: "/" },
    { label: "Blog", path: "/" },
  ],
  Support: [
    { label: "Help Center", path: "/" },
    { label: "Returns", path: "/" },
    { label: "Warranty", path: "/" },
    { label: "Contact Us", path: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            {/* White background pill for logo legibility on dark footer */}
            <div className="inline-block bg-white rounded-xl px-3 py-2 mb-5">
              <img
                src={LOGO_URL}
                alt="ReWise Choice"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-primary-foreground/70 font-body leading-relaxed">
              Find Smarter. Buy Wiser. Premium electronics curated for every lifestyle and budget.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span className="text-xs font-mono text-primary-foreground/60">TRUSTED STORE · EST. 2024</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-accent mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm font-body text-primary-foreground/70 hover:text-accent transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-primary-foreground/50">
            © {new Date().getFullYear()} REWISE CHOICE. ALL RIGHTS RESERVED.
          </p>
          <p className="text-xs font-body text-primary-foreground/50">
            Find Smarter. Buy Wiser.
          </p>
        </div>
      </div>
    </footer>
  );
}