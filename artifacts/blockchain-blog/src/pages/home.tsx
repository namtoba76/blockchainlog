import { useState } from "react";
import { Link } from "wouter";
import { useListPosts } from "@workspace/api-client-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES = ["Tất cả", "DeFi", "NFT", "Bitcoin", "Ethereum", "Altcoin", "Phân tích", "Tin tức"];

export default function Home() {
  const { data: posts, isLoading } = useListPosts();
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredPosts = posts?.filter(post => 
    activeCategory === "Tất cả" ? true : post.category === activeCategory
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 mb-8">
        <h1 className="text-4xl font-mono font-bold tracking-tighter uppercase border-b border-primary pb-4 inline-block self-start">
          <span className="text-primary">{'>'}</span> LATEST_POSTS
        </h1>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              data-testid={`button-filter-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 text-xs font-mono border transition-all ${
                activeCategory === cat 
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_10px_rgba(57,255,20,0.2)]" 
                  : "bg-transparent text-muted-foreground border-border hover:border-primary hover:text-primary"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-64 w-full bg-card border border-border" />
          ))}
        </div>
      ) : filteredPosts?.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border bg-card/20">
          <p className="font-mono text-muted-foreground uppercase" data-testid="text-empty-state">
            {'// KHÔNG TÌM THẤY BÀI VIẾT NÀO'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts?.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link 
                href={`/posts/${post.id}`} 
                data-testid={`link-post-${post.id}`}
                className="group block h-full border border-border bg-card hover:border-primary transition-colors overflow-hidden flex flex-col relative"
              >
                {post.coverImageUrl ? (
                  <div className="h-48 overflow-hidden border-b border-border">
                    <img 
                      src={post.coverImageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100 grayscale-[20%] group-hover:grayscale-0"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-card to-muted flex items-center justify-center border-b border-border">
                    <span className="font-mono text-muted-foreground/30 text-4xl opacity-50 block tracking-widest font-bold">
                      {post.category ? post.category.toUpperCase().substring(0, 3) : 'LOG'}
                    </span>
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-primary border border-primary/30 px-2 py-0.5 bg-primary/5">
                      {post.category?.toUpperCase() || 'UNCATEGORIZED'}
                    </span>
                    <time className="text-xs text-muted-foreground font-mono">
                      {format(new Date(post.publishedAt), 'dd.MM.yyyy')}
                    </time>
                  </div>
                  <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
                    {post.excerpt || post.content.substring(0, 120) + "..."}
                  </p>
                  <div className="mt-auto flex items-center text-xs font-mono text-muted-foreground group-hover:text-primary transition-colors">
                    ĐỌC TIẾP <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary opacity-0 group-hover:opacity-100 transition-opacity m-1"></div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
