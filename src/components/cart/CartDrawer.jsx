import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingCart, ArrowRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { useQueryClient } from "@tanstack/react-query";

const LOGO_URL = "https://media.base44.com/images/public/6a120c2031bcc4807aa781b3/e612ba426_FinalLogoRewiseChoice.png";

export default function CartDrawer({ open, onClose, items = [] }) {
  const queryClient = useQueryClient();
  const total = items.reduce((s, i) => s + i.price * (i.quantity || 1), 0);

  const updateQty = async (item, delta) => {
    const newQty = (item.quantity || 1) + delta;
    if (newQty <= 0) {
      await base44.entities.CartItem.delete(item.id);
    } else {
      await base44.entities.CartItem.update(item.id, { quantity: newQty });
    }
    queryClient.invalidateQueries({ queryKey: ["cart"] });
  };

  const removeItem = async (id) => {
    await base44.entities.CartItem.delete(id);
    queryClient.invalidateQueries({ queryKey: ["cart"] });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 bg-white border-l border-border flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border bg-primary text-white">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-accent" />
                <h2 className="font-display font-bold text-base">YOUR CART</h2>
                <span className="text-xs font-mono text-white/60 bg-white/10 px-2 py-0.5 rounded-full">
                  {items.length} items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-secondary/30">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <ShoppingCart className="w-12 h-12 text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground font-display font-semibold">Your cart is empty</p>
                  <p className="text-xs font-body text-muted-foreground mt-1">Add items to get started</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    className="flex gap-4 p-4 rounded-xl bg-white border border-border shadow-sm"
                  >
                    {item.product_image && (
                      <img
                        src={item.product_image}
                        alt={item.product_name}
                        className="w-20 h-20 object-cover rounded-lg bg-secondary"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-semibold text-sm truncate text-foreground">
                        {item.product_name}
                      </h4>
                      <p className="font-mono text-primary font-bold text-sm mt-1">
                        ${item.price.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQty(item, -1)}
                          className="w-7 h-7 rounded-md bg-secondary border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-sm w-6 text-center font-bold">{item.quantity || 1}</span>
                        <button
                          onClick={() => updateQty(item, 1)}
                          className="w-7 h-7 rounded-md bg-secondary border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto p-1.5 rounded-md text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-border bg-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground font-body">Order Total</span>
                  <span className="font-display font-bold text-2xl text-primary">
                    ${total.toLocaleString()}
                  </span>
                </div>
                <Button className="w-full h-12 font-display font-bold tracking-wide text-sm gap-2 bg-accent hover:bg-accent/90 text-white shadow-md glow-green">
                  PROCEED TO CHECKOUT <ArrowRight className="w-4 h-4" />
                </Button>
                <p className="text-[10px] font-mono text-muted-foreground text-center">
                  🔒 SECURE CHECKOUT · 256-BIT SSL ENCRYPTION
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}