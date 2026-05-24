import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingCart, ArrowRight, Trash2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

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
    toast.success("Item removed");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[420px] z-50 bg-white flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#1B2D6B]">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-[#3CB54A]" />
                <h2 className="font-display font-bold text-base text-white">YOUR CART</h2>
                <span className="text-xs bg-white/15 text-white/70 px-2 py-0.5 rounded-full font-mono">
                  {items.length} items
                </span>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                    <ShoppingCart className="w-7 h-7 text-gray-300" />
                  </div>
                  <p className="font-display font-semibold text-gray-500">Your cart is empty</p>
                  <p className="text-xs text-gray-400 mt-1 font-body">Add items to get started</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 80 }}
                    className="flex gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm"
                  >
                    {item.product_image && (
                      <img src={item.product_image} alt={item.product_name} className="w-20 h-20 object-cover rounded-xl bg-gray-50 border border-gray-100" />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-semibold text-sm text-[#1B2D6B] truncate">{item.product_name}</h4>
                      <p className="font-display font-bold text-[#1B2D6B] text-sm mt-1">${item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQty(item, -1)} className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-[#1B2D6B] hover:text-white transition-all text-gray-600">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-sm font-bold text-[#1B2D6B] w-5 text-center">{item.quantity || 1}</span>
                        <button onClick={() => updateQty(item, 1)} className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-[#1B2D6B] hover:text-white transition-all text-gray-600">
                          <Plus className="w-3 h-3" />
                        </button>
                        <button onClick={() => removeItem(item.id)} className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all">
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
              <div className="p-5 border-t border-gray-100 bg-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 font-body">Order Total</span>
                  <span className="font-display font-bold text-2xl text-[#1B2D6B]">${total.toLocaleString()}</span>
                </div>
                <button className="w-full h-12 rounded-xl bg-[#3CB54A] hover:bg-[#34a343] text-white font-display font-bold tracking-wide text-sm flex items-center justify-center gap-2 transition-all shadow-md">
                  CHECKOUT <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center text-gray-400 font-body">🔒 Secure Checkout · SSL Encrypted</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}