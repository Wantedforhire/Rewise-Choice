import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { X, Link2, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function ImportFromAmazonModal({ onClose, onImported }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleFetch = async () => {
    if (!url.trim()) { toast.error("Please enter an Amazon URL"); return; }
    setLoading(true);
    setPreview(null);
    const res = await base44.functions.invoke("importFromAmazon", { amazon_url: url.trim() });
    setPreview(res.data.product);
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await base44.entities.Product.create(preview);
    toast.success("Product imported successfully!");
    onImported();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF9900]/10 flex items-center justify-center">
              <Link2 className="w-4 h-4 text-[#FF9900]" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-[#1B2D6B]">Import from Amazon</h2>
              <p className="text-[10px] text-gray-400 font-body">Auto-fill product details using AI</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          {/* URL Input */}
          <div>
            <label className="text-xs font-mono text-gray-500 uppercase tracking-wide block mb-2">Amazon Product URL</label>
            <div className="flex gap-2">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !loading && handleFetch()}
                placeholder="https://www.amazon.in/dp/..."
                className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body"
              />
              <button
                onClick={handleFetch}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF9900] text-white font-display font-semibold text-xs hover:bg-[#e68a00] transition-all disabled:opacity-60 shrink-0"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                {loading ? "Fetching..." : "Fetch"}
              </button>
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center py-8 text-center">
              <Loader2 className="w-8 h-8 text-[#1B2D6B] animate-spin mb-3" />
              <p className="font-display font-semibold text-sm text-[#1B2D6B]">Analyzing product page...</p>
              <p className="text-xs text-gray-400 font-body mt-1">AI is extracting product details</p>
            </div>
          )}

          {/* Preview */}
          {preview && !loading && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#3CB54A] font-mono font-bold">
                <CheckCircle2 className="w-4 h-4" /> Product data extracted successfully
              </div>

              <div className="flex gap-4 bg-gray-50 rounded-2xl p-4">
                {preview.image_url && (
                  <img src={preview.image_url} alt={preview.name} className="w-20 h-20 object-cover rounded-xl shrink-0 bg-white border border-gray-100" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-sm text-[#1B2D6B] line-clamp-2">{preview.name}</p>
                  <p className="text-xs text-gray-500 font-body mt-1 line-clamp-2">{preview.short_description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-mono font-bold text-sm text-[#1B2D6B]">₹{preview.price?.toLocaleString("en-IN")}</span>
                    {preview.original_price && (
                      <span className="font-mono text-xs text-gray-400 line-through">₹{preview.original_price?.toLocaleString("en-IN")}</span>
                    )}
                    {preview.rating && (
                      <span className="text-xs font-mono text-yellow-600">★ {preview.rating}</span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono bg-[#1B2D6B]/10 text-[#1B2D6B] px-2 py-0.5 rounded-md capitalize mt-1.5 inline-block">
                    {preview.category?.replace("_", " ")}
                  </span>
                </div>
              </div>

              {preview.specs?.length > 0 && (
                <div>
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wide mb-2">Specs extracted</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {preview.specs.slice(0, 6).map((s, i) => (
                      <div key={i} className="flex gap-1 text-xs">
                        <span className="text-gray-400 font-body shrink-0">{s.label}:</span>
                        <span className="text-gray-700 font-body line-clamp-1">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(preview.pros?.length > 0 || preview.cons?.length > 0) && (
                <div className="grid grid-cols-2 gap-3">
                  {preview.pros?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-mono text-[#3CB54A] uppercase tracking-wide mb-1">Pros</p>
                      {preview.pros.map((p, i) => <p key={i} className="text-xs text-gray-600 font-body">+ {p}</p>)}
                    </div>
                  )}
                  {preview.cons?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-mono text-red-400 uppercase tracking-wide mb-1">Cons</p>
                      {preview.cons.map((c, i) => <p key={i} className="text-xs text-gray-600 font-body">- {c}</p>)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-display font-semibold text-sm hover:bg-gray-50">Cancel</button>
          {preview && (
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-sm hover:bg-[#162460] disabled:opacity-70"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {saving ? "Saving..." : "Import Product"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}