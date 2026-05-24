import React, { useState, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { X, Plus, Trash2, Upload, Loader2, ImageIcon } from "lucide-react";
import { toast } from "sonner";

const EMPTY = {
  name: "", slug: "", category: "smartphones", price: "", original_price: "",
  short_description: "", description: "", image_url: "", hover_image_url: "",
  amazon_url: "", ref_code: "", rating: "", stock: 100, badge: "",
  is_featured: false, is_flagship: false,
  specs: [], pros: [], cons: [],
};

const CATEGORIES = ["smartphones", "laptops", "smartwatches", "headphones", "gaming", "home_appliances", "gadgets"];
const BADGES = ["", "new", "bestseller", "limited", "sale"];

export default function ProductForm({ product, onClose, onSaved }) {
  const [form, setForm] = useState(product ? {
    ...EMPTY, ...product,
    specs: product.specs || [],
    pros: product.pros || [],
    cons: product.cons || [],
  } : { ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingHover, setUploadingHover] = useState(false);
  const imageInputRef = useRef(null);
  const hoverInputRef = useRef(null);

  const uploadImage = async (file, field, setUploading) => {
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    set(field, file_url);
    setUploading(false);
    toast.success("Image uploaded");
  };

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const addSpec = () => set("specs", [...form.specs, { label: "", value: "" }]);
  const updateSpec = (i, field, val) => set("specs", form.specs.map((s, idx) => idx === i ? { ...s, [field]: val } : s));
  const removeSpec = (i) => set("specs", form.specs.filter((_, idx) => idx !== i));

  const addPro = () => set("pros", [...form.pros, ""]);
  const updatePro = (i, val) => set("pros", form.pros.map((p, idx) => idx === i ? val : p));
  const removePro = (i) => set("pros", form.pros.filter((_, idx) => idx !== i));

  const addCon = () => set("cons", [...form.cons, ""]);
  const updateCon = (i, val) => set("cons", form.cons.map((c, idx) => idx === i ? val : c));
  const removeCon = (i) => set("cons", form.cons.filter((_, idx) => idx !== i));

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error("Name and price are required"); return; }
    setSaving(true);
    const data = {
      ...form,
      price: parseFloat(form.price) || 0,
      original_price: parseFloat(form.original_price) || null,
      rating: parseFloat(form.rating) || null,
      stock: parseInt(form.stock) || 100,
    };
    if (product) {
      await base44.entities.Product.update(product.id, data);
      toast.success("Product updated");
    } else {
      await base44.entities.Product.create(data);
      toast.success("Product created");
    }
    onSaved();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-display font-bold text-[#1B2D6B]">{product ? "Edit Product" : "Add Product"}</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400"><X className="w-5 h-5" /></button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          {/* Basic */}
          <Section title="Basic Info">
            <Field label="Product Name *">
              <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. iPhone 15 Pro" className={inputCls} />
            </Field>
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Category">
                <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c.replace("_", " ")}</option>)}
                </select>
              </Field>
              <Field label="Badge">
                <select value={form.badge} onChange={(e) => set("badge", e.target.value)} className={inputCls}>
                  {BADGES.map((b) => <option key={b} value={b}>{b || "None"}</option>)}
                </select>
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Price (₹) *">
                <input type="number" value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="e.g. 79999" className={inputCls} />
              </Field>
              <Field label="Original Price (₹)">
                <input type="number" value={form.original_price} onChange={(e) => set("original_price", e.target.value)} placeholder="e.g. 89999" className={inputCls} />
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Rating (0–5)">
                <input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e) => set("rating", e.target.value)} placeholder="e.g. 4.5" className={inputCls} />
              </Field>
              <Field label="Stock">
                <input type="number" value={form.stock} onChange={(e) => set("stock", e.target.value)} className={inputCls} />
              </Field>
            </div>
          </Section>

          {/* Media */}
          <Section title="Media & Links">
            <Field label="Main Product Image">
              <div className="flex gap-3 items-start">
                {/* Preview */}
                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 overflow-hidden">
                  {form.image_url ? (
                    <img src={form.image_url} alt="preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-gray-300" />
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <input
                    value={form.image_url}
                    onChange={(e) => set("image_url", e.target.value)}
                    placeholder="https://... or upload below"
                    className={inputCls}
                  />
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], "image_url", setUploadingImage)}
                  />
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    disabled={uploadingImage}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1B2D6B]/30 text-[#1B2D6B] text-xs font-display font-semibold hover:bg-[#1B2D6B]/5 transition-all disabled:opacity-60"
                  >
                    {uploadingImage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    {uploadingImage ? "Uploading..." : "Upload Image"}
                  </button>
                </div>
              </div>
            </Field>
            <Field label="Hover Image">
              <div className="flex gap-3 items-start">
                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 overflow-hidden">
                  {form.hover_image_url ? (
                    <img src={form.hover_image_url} alt="hover preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-gray-300" />
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <input
                    value={form.hover_image_url}
                    onChange={(e) => set("hover_image_url", e.target.value)}
                    placeholder="https://... or upload below"
                    className={inputCls}
                  />
                  <input
                    ref={hoverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], "hover_image_url", setUploadingHover)}
                  />
                  <button
                    type="button"
                    onClick={() => hoverInputRef.current?.click()}
                    disabled={uploadingHover}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1B2D6B]/30 text-[#1B2D6B] text-xs font-display font-semibold hover:bg-[#1B2D6B]/5 transition-all disabled:opacity-60"
                  >
                    {uploadingHover ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    {uploadingHover ? "Uploading..." : "Upload Image"}
                  </button>
                </div>
              </div>
            </Field>
            <Field label="Amazon Affiliate URL">
              <input value={form.amazon_url} onChange={(e) => set("amazon_url", e.target.value)} placeholder="https://amazon.in/dp/..." className={inputCls} />
            </Field>
          </Section>

          {/* Description */}
          <Section title="Description">
            <Field label="Short Description">
              <input value={form.short_description} onChange={(e) => set("short_description", e.target.value)} placeholder="One-line tagline" className={inputCls} />
            </Field>
            <Field label="Full Description">
              <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={3} placeholder="Detailed product description..." className={`${inputCls} resize-none`} />
            </Field>
          </Section>

          {/* Specs */}
          <Section title="Specifications" action={<button onClick={addSpec} className="flex items-center gap-1 text-xs text-[#1B2D6B] font-display font-semibold hover:underline"><Plus className="w-3 h-3" /> Add Spec</button>}>
            {form.specs.map((spec, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input value={spec.label} onChange={(e) => updateSpec(i, "label", e.target.value)} placeholder="Label" className={`${inputCls} flex-1`} />
                <input value={spec.value} onChange={(e) => updateSpec(i, "value", e.target.value)} placeholder="Value" className={`${inputCls} flex-1`} />
                <button onClick={() => removeSpec(i)} className="p-2 text-gray-400 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
            {form.specs.length === 0 && <p className="text-xs text-gray-400 font-body">No specs added yet.</p>}
          </Section>

          {/* Pros & Cons */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Section title="Pros" action={<button onClick={addPro} className="flex items-center gap-1 text-xs text-[#3CB54A] font-display font-semibold hover:underline"><Plus className="w-3 h-3" /> Add</button>}>
              {form.pros.map((pro, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input value={pro} onChange={(e) => updatePro(i, e.target.value)} placeholder="e.g. Long battery life" className={`${inputCls} flex-1`} />
                  <button onClick={() => removePro(i)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
              {form.pros.length === 0 && <p className="text-xs text-gray-400 font-body">No pros added.</p>}
            </Section>
            <Section title="Cons" action={<button onClick={addCon} className="flex items-center gap-1 text-xs text-red-400 font-display font-semibold hover:underline"><Plus className="w-3 h-3" /> Add</button>}>
              {form.cons.map((con, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input value={con} onChange={(e) => updateCon(i, e.target.value)} placeholder="e.g. Expensive" className={`${inputCls} flex-1`} />
                  <button onClick={() => removeCon(i)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
              {form.cons.length === 0 && <p className="text-xs text-gray-400 font-body">No cons added.</p>}
            </Section>
          </div>

          {/* Flags */}
          <Section title="Flags">
            <div className="flex gap-5">
              {[["is_featured", "Featured"], ["is_flagship", "Flagship"]].map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form[key]} onChange={(e) => set(key, e.target.checked)} className="w-4 h-4 rounded accent-[#1B2D6B]" />
                  <span className="text-sm font-body text-gray-600">{label}</span>
                </label>
              ))}
            </div>
          </Section>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-display font-semibold text-sm hover:bg-gray-50 transition-all">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-sm hover:bg-[#162460] transition-all disabled:opacity-70">
            {saving ? "Saving..." : product ? "Update Product" : "Create Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls = "w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body";

function Section({ title, children, action }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">{title}</h4>
        {action}
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs font-body text-gray-500 block mb-1.5">{label}</label>
      {children}
    </div>
  );
}