import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success("You're subscribed! Watch your inbox for exclusive deals.");
      setEmail("");
    }
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-[#1B2D6B] rounded-3xl overflow-hidden p-8 sm:p-14 text-center"
        >
          {/* Dots */}
          <div className="absolute inset-0 opacity-[0.05]"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }}
          />
          {/* Green orb */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#3CB54A]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-[#3CB54A] flex items-center justify-center mx-auto mb-5 shadow-lg">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Get Exclusive Deals
            </h2>
            <p className="mt-3 text-white/60 font-body max-w-md mx-auto text-sm sm:text-base">
              Subscribe for early access to new launches, flash sales, and smart buying tips.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#3CB54A]/50"
              />
              <button
                type="submit"
                className="h-12 px-8 rounded-xl bg-[#3CB54A] hover:bg-[#34a343] text-white font-display font-bold tracking-wide text-sm gap-2 flex items-center justify-center transition-all shadow-lg shrink-0"
              >
                SUBSCRIBE <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="mt-4 text-[11px] text-white/35 font-mono">NO SPAM · UNSUBSCRIBE ANYTIME</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}