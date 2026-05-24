import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Reviews", value: "reviews" },
  { label: "Buying Guides", value: "buying_guides" },
  { label: "Tips & Tricks", value: "tips" },
  { label: "News", value: "news" },
  { label: "Comparisons", value: "comparisons" },
];

const CAT_COLORS = {
  reviews: "bg-blue-100 text-blue-700",
  buying_guides: "bg-purple-100 text-purple-700",
  tips: "bg-green-100 text-green-700",
  news: "bg-orange-100 text-orange-700",
  comparisons: "bg-pink-100 text-pink-700",
};

export default function Blog() {
  const [category, setCategory] = useState("all");

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["blog-posts", category],
    queryFn: () =>
      category === "all"
        ? base44.entities.BlogPost.filter({ is_published: true }, "-created_date", 20)
        : base44.entities.BlogPost.filter({ is_published: true, category }, "-created_date", 20),
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-[#1B2D6B] pt-20 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full mb-5">
            <BookOpen className="w-3.5 h-3.5 text-[#3CB54A]" />
            <span className="text-xs font-mono text-white/70 tracking-widest uppercase">ReWise Blog</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-white">Tech Insights & Reviews</h1>
          <p className="mt-3 text-white/60 font-body max-w-lg mx-auto text-sm sm:text-base">
            Expert buying guides, in-depth reviews, and smart tips to make informed decisions.
          </p>
        </div>
        <div className="relative -mb-1 mt-10">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,20 C360,50 1080,0 1440,20 L1440,40 L0,40 Z" fill="white" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-xs font-display font-semibold border transition-all ${
                category === cat.value
                  ? "bg-[#1B2D6B] text-white border-[#1B2D6B]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#1B2D6B]/40 hover:text-[#1B2D6B]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 overflow-hidden bg-white">
                <Skeleton className="h-48 w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-3 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 rounded-2xl">
            <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-4" />
            <p className="font-display text-xl text-gray-400">No posts yet</p>
            <p className="text-sm text-gray-400 mt-2">Check back soon for expert tech content</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BlogCard({ post, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/blog/${post.id}`} className="group block bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#1B2D6B]/15 transition-all">
        <div className="h-48 bg-gray-100 overflow-hidden">
          {post.cover_image ? (
            <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1B2D6B] to-[#2A3F8F] flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-white/30" />
            </div>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            {post.category && (
              <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-md ${CAT_COLORS[post.category] || "bg-gray-100 text-gray-600"}`}>
                {post.category.replace("_", " ")}
              </span>
            )}
            {post.read_time && (
              <span className="flex items-center gap-1 text-[10px] text-gray-400 font-body">
                <Clock className="w-3 h-3" /> {post.read_time} min read
              </span>
            )}
          </div>
          <h3 className="font-display font-bold text-base text-[#1B2D6B] group-hover:text-[#2A3F8F] transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="text-xs text-gray-500 font-body mt-2 line-clamp-2 leading-relaxed">{post.excerpt}</p>
          )}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-400 font-body">{post.author || "ReWise Team"}</span>
            <span className="text-xs text-[#1B2D6B] font-display font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
              Read More <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}