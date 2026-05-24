import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Plus, Pencil, Trash2, Search, Eye, EyeOff, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import BlogForm from "@/components/admin/BlogForm";

const CAT_COLORS = {
  reviews: "bg-blue-100 text-blue-700",
  buying_guides: "bg-purple-100 text-purple-700",
  tips: "bg-green-100 text-green-700",
  news: "bg-orange-100 text-orange-700",
  comparisons: "bg-pink-100 text-pink-700",
};

export default function AdminBlog() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["admin-blog-list"],
    queryFn: () => base44.entities.BlogPost.list("-created_date", 100),
  });

  const deletePost = async (id) => {
    if (!confirm("Delete this blog post?")) return;
    await base44.entities.BlogPost.delete(id);
    queryClient.invalidateQueries({ queryKey: ["admin-blog-list"] });
    toast.success("Post deleted");
  };

  const togglePublish = async (post) => {
    await base44.entities.BlogPost.update(post.id, { is_published: !post.is_published });
    queryClient.invalidateQueries({ queryKey: ["admin-blog-list"] });
    toast.success(post.is_published ? "Post unpublished" : "Post published");
  };

  const filtered = posts.filter((p) =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.author?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-xl text-[#1B2D6B]">Blog Posts</h2>
          <p className="text-xs text-gray-400 font-body mt-0.5">
            {posts.filter(p => p.is_published).length} published · {posts.filter(p => !p.is_published).length} drafts
          </p>
        </div>
        <button
          onClick={() => { setEditingPost(null); setShowForm(true); }}
          className="flex items-center gap-2 h-9 px-5 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-xs hover:bg-[#162460] transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="font-display text-lg">No posts found</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filtered.map((post) => (
              <div key={post.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors">
                {post.cover_image ? (
                  <img src={post.cover_image} alt={post.title} className="w-14 h-14 rounded-xl object-cover bg-gray-100 shrink-0" />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1B2D6B] to-[#2A3F8F] shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-display font-semibold text-sm text-gray-800 truncate">{post.title}</h3>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase shrink-0 ${post.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {post.is_published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-gray-400 font-body flex-wrap">
                    {post.category && (
                      <span className={`px-2 py-0.5 rounded-md font-mono uppercase font-bold text-[9px] ${CAT_COLORS[post.category] || "bg-gray-100 text-gray-500"}`}>
                        {post.category.replace("_", " ")}
                      </span>
                    )}
                    {post.author && <span>by {post.author}</span>}
                    {post.read_time && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.read_time} min
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => togglePublish(post)}
                    title={post.is_published ? "Unpublish" : "Publish"}
                    className={`p-2 rounded-lg transition-all ${post.is_published ? "text-green-500 hover:bg-green-50" : "text-gray-400 hover:text-green-500 hover:bg-green-50"}`}
                  >
                    {post.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => { setEditingPost(post); setShowForm(true); }}
                    className="p-2 rounded-lg text-gray-400 hover:text-[#1B2D6B] hover:bg-blue-50 transition-all"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <BlogForm
          post={editingPost}
          onClose={() => { setShowForm(false); setEditingPost(null); }}
          onSaved={() => {
            queryClient.invalidateQueries({ queryKey: ["admin-blog-list"] });
            setShowForm(false);
            setEditingPost(null);
          }}
        />
      )}
    </div>
  );
}