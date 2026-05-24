import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Package, BookOpen, ShoppingCart, TrendingUp, ArrowRight, Star, Tag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: products = [], isLoading: loadingProducts } = useQuery({
    queryKey: ["admin-products"],
    queryFn: () => base44.entities.Product.list("-created_date", 100),
  });

  const { data: posts = [], isLoading: loadingPosts } = useQuery({
    queryKey: ["admin-posts"],
    queryFn: () => base44.entities.BlogPost.list("-created_date", 100),
  });

  const { data: cartItems = [] } = useQuery({
    queryKey: ["admin-cart"],
    queryFn: () => base44.entities.CartItem.list("-created_date", 100),
  });

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, color: "bg-blue-50 text-blue-600", trend: "+3 this week" },
    { label: "Blog Posts", value: posts.length, icon: BookOpen, color: "bg-purple-50 text-purple-600", trend: `${posts.filter(p => p.is_published).length} published` },
    { label: "Cart Sessions", value: cartItems.length, icon: ShoppingCart, color: "bg-green-50 text-green-600", trend: "Active carts" },
    { label: "Avg Rating", value: products.length ? (products.reduce((s, p) => s + (p.rating || 0), 0) / products.filter(p => p.rating).length || 0).toFixed(1) : "—", icon: Star, color: "bg-yellow-50 text-yellow-600", trend: "Across all products" },
  ];

  const categoryCount = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const recentProducts = products.slice(0, 5);
  const recentPosts = posts.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-body text-gray-400">{stat.label}</span>
              <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-4 h-4" />
              </div>
            </div>
            {loadingProducts ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <p className="font-display font-bold text-2xl text-[#1B2D6B]">{stat.value}</p>
            )}
            <p className="text-[10px] text-gray-400 font-mono mt-1">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Category breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-sm text-[#1B2D6B]">Products by Category</h3>
            <Tag className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-3">
            {Object.entries(categoryCount).sort((a, b) => b[1] - a[1]).map(([cat, count]) => (
              <div key={cat} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-body text-gray-600 capitalize">{cat.replace("_", " ")}</span>
                    <span className="font-mono font-bold text-[#1B2D6B]">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1B2D6B] rounded-full"
                      style={{ width: `${(count / products.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Products */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-sm text-[#1B2D6B]">Recent Products</h3>
            <Link to="/admin/products" className="text-xs text-[#3CB54A] font-body hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} className="w-9 h-9 rounded-lg object-cover bg-gray-50 border border-gray-100 shrink-0" />
                ) : (
                  <div className="w-9 h-9 rounded-lg bg-gray-100 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-xs text-gray-800 truncate">{p.name}</p>
                  <p className="text-[10px] text-gray-400 font-mono capitalize">{p.category}</p>
                </div>
                <span className="text-xs font-mono font-bold text-[#1B2D6B] shrink-0">₹{p.price?.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Blog */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-sm text-[#1B2D6B]">Recent Posts</h3>
            <Link to="/admin/blog" className="text-xs text-[#3CB54A] font-body hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentPosts.map((p) => (
              <div key={p.id} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#1B2D6B]/10 flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4 text-[#1B2D6B]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-xs text-gray-800 line-clamp-1">{p.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md font-bold ${p.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {p.is_published ? "PUBLISHED" : "DRAFT"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {recentPosts.length === 0 && (
              <p className="text-xs text-gray-400 font-body text-center py-4">No posts yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h3 className="font-display font-bold text-sm text-[#1B2D6B] mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/products/new">
            <button className="flex items-center gap-2 h-9 px-5 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-xs hover:bg-[#162460] transition-all">
              <Package className="w-3.5 h-3.5" /> Add Product
            </button>
          </Link>
          <Link to="/admin/blog/new">
            <button className="flex items-center gap-2 h-9 px-5 rounded-xl border border-[#1B2D6B] text-[#1B2D6B] font-display font-semibold text-xs hover:bg-[#1B2D6B]/5 transition-all">
              <BookOpen className="w-3.5 h-3.5" /> New Blog Post
            </button>
          </Link>
          <Link to="/products">
            <button className="flex items-center gap-2 h-9 px-5 rounded-xl border border-gray-200 text-gray-600 font-display font-semibold text-xs hover:border-gray-300 transition-all">
              <TrendingUp className="w-3.5 h-3.5" /> View Store
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}