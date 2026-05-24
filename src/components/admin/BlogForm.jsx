import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { X } from "lucide-react";
import { toast } from "sonner";

const EMPTY = {
  title: "", slug: "", category: "reviews", excerpt: "", content: "",
  cover_image: "", author: "", read_time: "", is_published: false, tags: [],
};

const CATEGORIES = ["reviews", "buying_guides", "tips", "news", "comparisons"];

export default function BlogForm({ post, onClose, onSaved }) {
  const [form, setForm] = useState(post ? {
    ...EMPTY, ...post,
    tags: post.tags || [],
  } : { ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!form.tags.includes(tagInput.trim())) {
        set("tags", [...form.tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag) => set("tags", form.tags.filter((t) => t !== tag));

  const handleSave = async () => {
    if (!form.title || !form.content) { toast.error("Title and content are required"); return; }
    setSaving(true);
    const data = { ...form, read_time: parseInt(form.read_time) || null };
    if (post) {
      await base44.entities.BlogPost.update(post.id, data);
      toast.success("Post updated");
    } else {
      await base44.entities.BlogPost.create(data);
      toast.success("Post created");
    }
    onSaved();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-display font-bold text-[#1B2D6B]">{post ? "Edit Post" : "New Blog Post"}</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400"><X className="w-5 h-5" /></button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          <div>
            <label className={labelCls}>Title *</label>
            <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Post title" className={inputCls} />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Category</label>
              <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c.replace("_", " ")}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Author</label>
              <input value={form.author} onChange={(e) => set("author", e.target.value)} placeholder="Author name" className={inputCls} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Cover Image URL</label>
              <input value={form.cover_image} onChange={(e) => set("cover_image", e.target.value)} placeholder="https://..." className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Read Time (minutes)</label>
              <input type="number" value={form.read_time} onChange={(e) => set("read_time", e.target.value)} placeholder="e.g. 5" className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Excerpt</label>
            <textarea value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} rows={2} placeholder="Short summary shown in blog listing" className={`${inputCls} resize-none`} />
          </div>
          <div>
            <label className={labelCls}>Content * (Markdown supported)</label>
            <textarea value={form.content} onChange={(e) => set("content", e.target.value)} rows={10} placeholder="Write your post content in Markdown..." className={`${inputCls} resize-none font-mono text-xs`} />
          </div>

          {/* Tags */}
          <div>
            <label className={labelCls}>Tags (press Enter to add)</label>
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
              placeholder="e.g. smartphones"
              className={inputCls}
            />
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.tags.map((tag) => (
                  <span key={tag} className="flex items-center gap-1 text-xs font-mono bg-[#1B2D6B]/10 text-[#1B2D6B] px-2.5 py-1 rounded-lg">
                    #{tag}
                    <button onClick={() => removeTag(tag)} className="text-gray-400 hover:text-red-500 ml-0.5">×</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Published */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.is_published} onChange={(e) => set("is_published", e.target.checked)} className="w-4 h-4 rounded accent-[#1B2D6B]" />
            <div>
              <p className="text-sm font-body text-gray-700 font-medium">Publish immediately</p>
              <p className="text-xs text-gray-400 font-body">When checked, this post will be visible on the blog</p>
            </div>
          </label>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-display font-semibold text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-sm hover:bg-[#162460] disabled:opacity-70">
            {saving ? "Saving..." : post ? "Update Post" : "Publish Post"}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls = "w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body";
const labelCls = "text-xs font-body text-gray-500 block mb-1.5";