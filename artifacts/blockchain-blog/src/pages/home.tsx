import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { useListPosts } from "@workspace/api-client-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar } from "lucide-react";

const CATEGORIES = ["Tất cả", "DeFi", "NFT", "Bitcoin", "Ethereum", "Altcoin", "Phân tích", "Tin tức"];

function CategoryBadge({ category }: { category?: string | null }) {
  return (
    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary py-0.5">
      {category || "CHƯA PHÂN LOẠI"}
    </span>
  );
}

function PostCardLarge({ post }: { post: NonNullable<ReturnType<typeof useListPosts>["data"]>[0] }) {
  const plainText = post.content.replace(/<[^>]+>/g, "");
  return (
    <Link
      href={`/posts/${post.id}`}
      data-testid={`link-post-${post.id}`}
      className="group block"
    >
      <div className="grid md:grid-cols-2 gap-0 border border-border hover:border-primary/40 transition-colors">
        <div className="h-64 md:h-auto overflow-hidden bg-accent">
          {post.coverImageUrl ? (
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-heading font-bold text-7xl text-primary/10 uppercase tracking-widest">
                {post.category?.substring(0, 3) || "LOG"}
              </span>
            </div>
          )}
        </div>
        <div className="p-8 flex flex-col justify-center bg-white">
          <CategoryBadge category={post.category} />
          <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mt-2 mb-4 group-hover:text-primary transition-colors">
            {post.title}
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed line-clamp-3 mb-6">
            {post.excerpt || plainText.substring(0, 200)}
          </p>
          <time className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {format(new Date(post.publishedAt), "dd MMMM yyyy", { locale: vi })}
          </time>
        </div>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: NonNullable<ReturnType<typeof useListPosts>["data"]>[0] }) {
  const plainText = post.content.replace(/<[^>]+>/g, "");
  return (
    <Link
      href={`/posts/${post.id}`}
      data-testid={`link-post-${post.id}`}
      className="group block border border-border hover:border-primary/40 transition-colors bg-white"
    >
      <div className="h-48 overflow-hidden bg-accent">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-heading font-bold text-5xl text-primary/10 uppercase tracking-widest">
              {post.category?.substring(0, 3) || "LOG"}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <CategoryBadge category={post.category} />
        <h2 className="font-heading font-bold text-xl leading-tight mt-1 mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h2>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {post.excerpt || plainText.substring(0, 100)}
        </p>
        <time className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Calendar className="w-3 h-3" />
          {format(new Date(post.publishedAt), "dd/MM/yyyy")}
        </time>
      </div>
    </Link>
  );
}

export default function Home() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const catParam = params.get("cat") || "Tất cả";
  const [activeCategory, setActiveCategory] = useState(catParam);

  useEffect(() => {
    setActiveCategory(catParam);
  }, [catParam]);

  const { data: posts, isLoading } = useListPosts();

  const filteredPosts = posts?.filter(post =>
    activeCategory === "Tất cả" ? true : post.category === activeCategory
  );

  const featuredPost = filteredPosts?.[0];
  const remainingPosts = filteredPosts?.slice(1) ?? [];

  return (
    <div>
      <div className="border-b border-border mb-6 pb-3 flex flex-wrap items-center gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            data-testid={`button-filter-${cat}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1 text-xs font-semibold uppercase tracking-widest transition-colors ${
              activeCategory === cat
                ? "bg-primary text-white"
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-8">
          <Skeleton className="h-72 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-64 w-full" />)}
          </div>
        </div>
      ) : !filteredPosts?.length ? (
        <div className="text-center py-24 border border-dashed border-border bg-accent/30">
          <p className="text-muted-foreground text-sm uppercase tracking-widest" data-testid="text-empty-state">
            Chưa có bài viết nào
          </p>
          <Link
            href="/posts/new"
            data-testid="link-write-first"
            className="mt-6 inline-flex items-center text-sm font-semibold bg-primary text-white px-5 py-2 hover:bg-primary/90 transition-colors uppercase tracking-wide"
          >
            Viết bài đầu tiên
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {featuredPost && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <PostCardLarge post={featuredPost} />
            </motion.div>
          )}

          {remainingPosts.length > 0 && (
            <>
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-8 bg-primary inline-block" />
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Tin mới nhất
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {remainingPosts.map((post, i) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <PostCard post={post} />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
