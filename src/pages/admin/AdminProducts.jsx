import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Plus, Pencil, Trash2, Search, ExternalLink, Star, CheckCircle2, XCircle, Link2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import ProductForm from "@/components/admin/ProductForm";
import ImportFromAmazonModal from "@/components/admin/ImportFromAmazonModal";

export default function AdminProducts() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showImport, setShowImport] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products-list"],
    queryFn: () => base44.entities.Product.list("-created_date", 200),
  });

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    await base44.entities.Product.delete(id);
    queryClient.invalidateQueries({ queryKey: ["admin-products-list"] });
    toast.success("Product deleted");
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name?.toLowerCase().includes(search.toLowerCase()) || p.category?.includes(search.toLowerCase());
    const matchCat = categoryFilter === "all" || p.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-xl text-[#1B2D6B]">Products</h2>
          <p className="text-xs text-gray-400 font-body mt-0.5">{products.length} total products</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowImport(true)}
            className="flex items-center gap-2 h-9 px-4 rounded-xl border border-[#FF9900] text-[#FF9900] font-display font-semibold text-xs hover:bg-[#FF9900]/5 transition-all shrink-0"
          >
            <Link2 className="w-4 h-4" /> Import from Amazon
          </button>
          <button
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
            className="flex items-center gap-2 h-9 px-5 rounded-xl bg-[#1B2D6B] text-white font-display font-semibold text-xs hover:bg-[#162460] transition-all shrink-0"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B2D6B]/20 font-body"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none font-body bg-white"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c.replace("_", " ")}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="font-display text-lg">No products found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Product</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Price</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Rating</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Amazon</th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Featured</th>
                  <th className="text-right px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.image_url ? (
                          <img src={product.image_url} alt={product.name} className="w-10 h-10 rounded-xl object-cover bg-gray-100 shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-gray-100 shrink-0" />
                        )}
                        <div>
                          <p className="font-display font-semibold text-sm text-gray-800 line-clamp-1">{product.name}</p>
                          {product.badge && (
                            <span className="text-[10px] font-mono text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded capitalize">{product.badge}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-body text-gray-500 capitalize">{product.category?.replace("_", " ")}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-mono font-bold text-xs text-[#1B2D6B]">₹{product.price?.toLocaleString("en-IN")}</p>
                        {product.original_price && (
                          <p className="font-mono text-[10px] text-gray-400 line-through">₹{product.original_price?.toLocaleString("en-IN")}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {product.rating ? (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-mono text-gray-600">{product.rating}</span>
                        </div>
                      ) : <span className="text-xs text-gray-300">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      {product.amazon_url ? (
                        <a href={product.amazon_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-[#FF9900] hover:underline font-body">
                          <ExternalLink className="w-3 h-3" /> Link
                        </a>
                      ) : <span className="text-xs text-gray-300">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      {product.is_featured ? (
                        <CheckCircle2 className="w-4 h-4 text-[#3CB54A]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-gray-300" />
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => { setEditingProduct(product); setShowForm(true); }}
                          className="p-2 rounded-lg text-gray-400 hover:text-[#1B2D6B] hover:bg-blue-50 transition-all"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showImport && (
        <ImportFromAmazonModal
          onClose={() => setShowImport(false)}
          onImported={() => {
            queryClient.invalidateQueries({ queryKey: ["admin-products-list"] });
            setShowImport(false);
          }}
        />
      )}

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={() => { setShowForm(false); setEditingProduct(null); }}
          onSaved={() => {
            queryClient.invalidateQueries({ queryKey: ["admin-products-list"] });
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}