import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Clock, ArrowLeft, User, ChevronRight, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import ReactMarkdown from "react-markdown";

const CAT_COLORS = {
  reviews: "bg-blue-100 text-blue-700",
  buying_guides: "bg-purple-100 text-purple-700",
  tips: "bg-green-100 text-green-700",
  news: "bg-orange-100 text-orange-700",
  comparisons: "bg-pink-100 text-pink-700",
};

export default function BlogPost() {
  const { id } = useParams();

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", id],
    queryFn: async () => {
      const list = await base44.entities.BlogPost.filter({ id });
      return list[0];
    },
  });

  const { data: related = [] } = useQuery({
    queryKey: ["related-posts", post?.category],
    queryFn: () => base44.entities.BlogPost.filter({ is_published: true, category: post.category }, "-created_date", 4),
    enabled: !!post?.category,
  });

  if (isLoading) {
    return (
      <div className="pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto bg-white min-h-screen">
        <Skeleton className="h-64 w-full rounded-2xl mb-6" />
        <Skeleton className="h-8 w-3/4 mb-3" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <div className="space-y-3">
          {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-24 pb-16 text-center bg-white min-h-screen">
        <p className="font-display text-xl text-gray-400">Post not found</p>
        <Link to="/blog" className="text-[#1B2D6B] text-sm mt-4 inline-flex items-center gap-1 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Cover */}
      {post.cover_image && (
        <div className="h-64 sm:h-80 w-full overflow-hidden bg-gray-100">
          <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-xs text-gray-400 font-body">
          <Link to="/" className="hover:text-[#1B2D6B]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/blog" className="hover:text-[#1B2D6B]">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-500 truncate max-w-[160px]">{post.title}</span>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {post.category && (
              <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-md ${CAT_COLORS[post.category] || "bg-gray-100 text-gray-600"}`}>
                {post.category.replace("_", " ")}
              </span>
            )}
            {post.tags?.map((tag) => (
              <span key={tag} className="text-[10px] font-mono text-gray-400 bg-gray-100 px-2 py-1 rounded-md">#{tag}</span>
            ))}
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#1B2D6B] leading-tight">{post.title}</h1>

          <div className="flex items-center gap-5 mt-4 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <User className="w-4 h-4" />
              <span className="font-body">{post.author || "ReWise Team"}</span>
            </div>
            {post.read_time && (
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span className="font-body">{post.read_time} min read</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="mt-8 prose prose-slate max-w-none prose-headings:font-display prose-headings:text-[#1B2D6B] prose-a:text-[#3CB54A] prose-strong:text-[#1B2D6B]">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </motion.div>

        {/* Related posts */}
        {related.filter((p) => p.id !== post.id).length > 0 && (
          <div className="mt-14 pt-10 border-t border-gray-100">
            <h2 className="font-display font-bold text-xl text-[#1B2D6B] mb-6">Related Posts</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.filter((p) => p.id !== post.id).slice(0, 2).map((p) => (
                <Link key={p.id} to={`/blog/${p.id}`} className="group block bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-all p-4">
                  <div className="flex items-start gap-3">
                    {p.cover_image ? (
                      <img src={p.cover_image} alt={p.title} className="w-16 h-16 object-cover rounded-xl shrink-0 bg-gray-50" />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-[#1B2D6B] flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5 text-white/40" />
                      </div>
                    )}
                    <div>
                      <h4 className="font-display font-semibold text-sm text-[#1B2D6B] group-hover:underline line-clamp-2 leading-snug">{p.title}</h4>
                      {p.read_time && (
                        <span className="flex items-center gap-1 text-[10px] text-gray-400 mt-1 font-body">
                          <Clock className="w-3 h-3" /> {p.read_time} min
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-[#1B2D6B] font-display font-semibold hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}