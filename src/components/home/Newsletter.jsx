import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
    <section className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-br from-primary to-navy-light overflow-hidden p-8 sm:p-14 text-center"
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
              Get Exclusive Deals
            </h2>
            <p className="mt-3 text-white/70 font-body max-w-md mx-auto text-sm sm:text-base">
              Subscribe for early access to new launches, flash sales, and smart buying tips.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 font-body text-sm"
              />
              <Button
                type="submit"
                className="h-12 px-8 font-display font-bold tracking-wide gap-2 bg-accent hover:bg-accent/90 text-white shadow-lg shrink-0"
              >
                SUBSCRIBE <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
            <p className="mt-4 text-[11px] font-mono text-white/40">
              NO SPAM · UNSUBSCRIBE ANYTIME
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}