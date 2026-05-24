import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

const COLORS = ["#1B2D6B", "#3CB54A", "#FF9900", "#E53E3E", "#805AD5", "#2B6CB0", "#D69E2E"];

export default function AdminAnalytics() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-analytics-products"],
    queryFn: () => base44.entities.Product.list("-created_date", 200),
  });

  const { data: posts = [] } = useQuery({
    queryKey: ["admin-analytics-posts"],
    queryFn: () => base44.entities.BlogPost.list("-created_date", 100),
  });

  const categoryData = Object.entries(
    products.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {})
  ).map(([name, value]) => ({ name: name.replace("_", " "), value })).sort((a, b) => b.value - a.value);

  const ratingData = [5, 4, 3, 2, 1].map((r) => ({
    rating: `${r}★`,
    count: products.filter((p) => Math.round(p.rating) === r).length,
  }));

  const priceRanges = [
    { range: "< ₹10K", count: products.filter(p => p.price < 10000).length },
    { range: "₹10-25K", count: products.filter(p => p.price >= 10000 && p.price < 25000).length },
    { range: "₹25-50K", count: products.filter(p => p.price >= 25000 && p.price < 50000).length },
    { range: "₹50-100K", count: products.filter(p => p.price >= 50000 && p.price < 100000).length },
    { range: "> ₹1L", count: products.filter(p => p.price >= 100000).length },
  ];

  const blogCatData = Object.entries(
    posts.reduce((acc, p) => { if (p.category) acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {})
  ).map(([name, value]) => ({ name: name.replace("_", " "), value }));

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-bold text-xl text-[#1B2D6B]">Analytics</h2>
        <p className="text-xs text-gray-400 font-body mt-0.5">Catalog and content overview</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Products", value: products.length },
          { label: "Featured", value: products.filter(p => p.is_featured).length },
          { label: "Published Posts", value: posts.filter(p => p.is_published).length },
          { label: "Avg Price", value: `₹${Math.round(products.reduce((s, p) => s + (p.price || 0), 0) / (products.length || 1)).toLocaleString("en-IN")}` },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm text-center">
            <p className="font-display font-bold text-2xl text-[#1B2D6B]">{s.value}</p>
            <p className="text-xs text-gray-400 font-body mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Products by Category */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-display font-bold text-sm text-[#1B2D6B] mb-5">Products by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: "var(--font-body)" }} />
              <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
              <Tooltip formatter={(v) => [v, "Products"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="value" fill="#1B2D6B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Price Range Distribution */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-display font-bold text-sm text-[#1B2D6B] mb-5">Price Range Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={priceRanges}>
              <XAxis dataKey="range" tick={{ fontSize: 10, fontFamily: "var(--font-body)" }} />
              <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
              <Tooltip formatter={(v) => [v, "Products"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#3CB54A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Rating Distribution */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-display font-bold text-sm text-[#1B2D6B] mb-5">Rating Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ratingData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 10 }} allowDecimals={false} />
              <YAxis dataKey="rating" type="category" tick={{ fontSize: 11 }} width={30} />
              <Tooltip formatter={(v) => [v, "Products"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#FF9900" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Blog by Category Pie */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-display font-bold text-sm text-[#1B2D6B] mb-5">Blog Posts by Category</h3>
          {blogCatData.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm font-body">No blog data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={blogCatData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name} (${value})`} labelLine={false}>
                  {blogCatData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}