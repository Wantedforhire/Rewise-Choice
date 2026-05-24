import React, { useState } from "react";
import { toast } from "sonner";
import { Save, Globe, Mail, Store, Tag } from "lucide-react";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    storeName: "ReWise Choice",
    storeEmail: "hello@rewisechoice.com",
    currency: "INR",
    affiliateTag: "",
    metaDescription: "Find Smarter. Buy Wiser. Premium electronics curated for the best value.",
  });

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display font-bold text-xl text-[#1B2D6B]">Settings</h2>
        <p className="text-xs text-gray-400 font-body mt-0.5">Manage your store configuration</p>
      </div>

      {/* Store Info */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-[#1B2D6B]/10 flex items-center justify-center">
            <Store className="w-4 h-4 text-[#1B2D6B]" />
          </div>
          <h3 className="font-display font-semibold text-sm text-[#1B2D6B]">Store Information</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-mono text-gray-500 uppercase tracking-wide block mb-1.5">Store Name</label>
            <input
              type="text"
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body"
            />
          </div>
          <div>
            <label className="text-xs font-mono text-gray-500 uppercase tracking-wide block mb-1.5">Contact Email</label>
            <input
              type="email"
              value={settings.storeEmail}
              onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-mono text-gray-500 uppercase tracking-wide block mb-1.5">Meta Description</label>
          <textarea
            value={settings.metaDescription}
            onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
            rows={3}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body resize-none"
          />
        </div>
      </div>

      {/* Amazon Affiliate */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
            <Tag className="w-4 h-4 text-[#FF9900]" />
          </div>
          <h3 className="font-display font-semibold text-sm text-[#1B2D6B]">Amazon Affiliate</h3>
        </div>
        <div>
          <label className="text-xs font-mono text-gray-500 uppercase tracking-wide block mb-1.5">Associate Tag</label>
          <input
            type="text"
            placeholder="e.g. rewisechoice-21"
            value={settings.affiliateTag}
            onChange={(e) => setSettings({ ...settings, affiliateTag: e.target.value })}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body"
          />
          <p className="text-xs text-gray-400 font-body mt-1.5">Your Amazon Associates tag will be appended to all affiliate links.</p>
        </div>
      </div>

      {/* Currency */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
            <Globe className="w-4 h-4 text-[#3CB54A]" />
          </div>
          <h3 className="font-display font-semibold text-sm text-[#1B2D6B]">Region & Currency</h3>
        </div>
        <div>
          <label className="text-xs font-mono text-gray-500 uppercase tracking-wide block mb-1.5">Currency</label>
          <select
            value={settings.currency}
            onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none font-body bg-white"
          >
            <option value="INR">INR — Indian Rupee (₹)</option>
            <option value="USD">USD — US Dollar ($)</option>
            <option value="EUR">EUR — Euro (€)</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSave}
        className="flex items-center gap-2 h-10 px-6 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-sm hover:bg-[#162460] transition-all shadow-md"
      >
        <Save className="w-4 h-4" /> Save Settings
      </button>
    </div>
  );
}