import { Link, useSearch } from "wouter";
import { useListPosts, type Post } from "@workspace/api-client-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Newspaper, ArrowLeft } from "lucide-react";

const CATEGORY_BG: Record<string, string> = {
  Bitcoin: "bg-orange-50 text-orange-600 border-orange-100",
  Ethereum: "bg-indigo-50 text-indigo-600 border-indigo-100",
  DeFi: "bg-emerald-50 text-emerald-600 border-emerald-100",
  NFT: "bg-pink-50 text-pink-600 border-pink-100",
  Altcoin: "bg-violet-50 text-violet-600 border-violet-100",
  "Phân tích": "bg-sky-50 text-sky-600 border-sky-100",
  "Tin tức": "bg-rose-50 text-rose-600 border-rose-100",
};

const ALL_CATEGORIES = ["Bitcoin", "Ethereum", "DeFi", "NFT", "Altcoin", "Phân tích", "Tin tức"];

function CategoryTag({ category }: { category?: string | null }) {
  const cls = CATEGORY_BG[category ?? ""] ?? "bg-rose-50 text-rose-600 border-rose-100";
  return (
    <span className={`inline-block border rounded text-[9px] px-1.5 py-0.5 font-bold uppercase tracking-widest ${cls}`}>
      {category || "Tin tức"}
    </span>
  );
}

function ArticleCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex flex-col rounded-xl border border-gray-100 overflow-hidden hover:border-gray-200 hover:shadow-md transition-all duration-300"
    >
      <div className="overflow-hidden bg-gray-100 h-48">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Newspaper className="w-10 h-10 text-gray-300" />
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col gap-2 p-4">
        <CategoryTag category={post.category} />
        <h3 className="font-heading font-bold text-[16px] text-[#222] leading-snug group-hover:text-rose-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-gray-400 text-[12px] leading-relaxed line-clamp-2">{post.excerpt}</p>
        )}
        <div className="mt-auto pt-2 flex items-center justify-between text-[11px] text-gray-400">
          <span>{format(new Date(post.publishedAt), "d 'tháng' M, yyyy", { locale: vi })}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> 3 phút đọc
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Articles() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const catFilter = params.get("cat");

  const { data: allPosts, isLoading } = useListPosts();

  const posts = catFilter
    ? allPosts?.filter((p) => p.category === catFilter)
    : allPosts;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-rose-500 transition-colors mb-4"
        >
          <ArrowLeft className="w-3 h-3" /> Trang chủ
        </Link>
        <h1 className="font-heading font-bold text-3xl text-[#222]">
          {catFilter ? catFilter : "Tất cả bài viết"}
        </h1>
        {!isLoading && (
          <p className="text-gray-400 text-sm mt-1">{posts?.length ?? 0} bài viết</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/articles"
          className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border transition-colors ${
            !catFilter
              ? "bg-rose-500 text-white border-rose-500"
              : "border-gray-200 text-gray-500 hover:border-rose-300 hover:text-rose-500"
          }`}
        >
          Tất cả
        </Link>
        {ALL_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/articles?cat=${encodeURIComponent(cat)}`}
            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border transition-colors ${
              catFilter === cat
                ? "bg-rose-500 text-white border-rose-500"
                : "border-gray-200 text-gray-500 hover:border-rose-300 hover:text-rose-500"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-xl border border-gray-100 overflow-hidden">
              <Skeleton className="h-48 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !posts?.length && (
        <div className="py-24 text-center">
          <Newspaper className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            Chưa có bài viết nào{catFilter ? ` trong danh mục "${catFilter}"` : ""}
          </p>
        </div>
      )}

      {!isLoading && posts && posts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <ArticleCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
