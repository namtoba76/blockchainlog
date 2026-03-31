import { Link, useSearch } from "wouter";
import { useListPosts, type Post } from "@workspace/api-client-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, ArrowRight, Newspaper } from "lucide-react";

const CATEGORY_BG: Record<string, string> = {
  Bitcoin: "bg-orange-50 text-orange-600 border-orange-100",
  Ethereum: "bg-indigo-50 text-indigo-600 border-indigo-100",
  DeFi: "bg-emerald-50 text-emerald-600 border-emerald-100",
  NFT: "bg-pink-50 text-pink-600 border-pink-100",
  Altcoin: "bg-violet-50 text-violet-600 border-violet-100",
  "Phân tích": "bg-sky-50 text-sky-600 border-sky-100",
  "Tin tức": "bg-rose-50 text-rose-600 border-rose-100",
};

function CategoryTag({ category, small }: { category?: string | null; small?: boolean }) {
  const cls = CATEGORY_BG[category ?? ""] ?? "bg-rose-50 text-rose-600 border-rose-100";
  return (
    <span
      className={`inline-block border rounded font-bold uppercase tracking-widest ${cls} ${
        small ? "text-[9px] px-1.5 py-0.5" : "text-[10px] px-2 py-0.5"
      }`}
    >
      {category || "Tin tức"}
    </span>
  );
}

function ReadTime({ minutes = 3 }: { minutes?: number }) {
  return (
    <span className="flex items-center gap-1 text-[11px] text-gray-400">
      <Clock className="w-3 h-3" />
      {minutes} phút đọc
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">{children}</span>
      <div className="flex-1 h-px bg-gray-100" />
    </div>
  );
}

function SidebarLeft({ posts }: { posts: Post[] }) {
  return (
    <aside className="hidden lg:flex flex-col">
      <SectionTitle>News Explorer</SectionTitle>
      <div className="flex-1 overflow-y-auto max-h-[580px] pr-1 space-y-0">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="group flex flex-col gap-0.5 py-3 px-2 -mx-2 border-b border-gray-100 last:border-b-0 hover:bg-rose-50/50 rounded transition-colors cursor-pointer"
          >
            <span className="text-[10px] font-mono text-gray-400 tracking-wide">
              {format(new Date(post.publishedAt), "MMM d, yyyy")}
            </span>
            <span className="text-[13px] font-medium text-gray-800 leading-snug group-hover:text-rose-600 transition-colors line-clamp-2">
              {post.title}
            </span>
          </Link>
        ))}
      </div>
      <div className="pt-4 mt-2 border-t border-gray-100">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-rose-500 hover:text-rose-700 transition-colors"
        >
          News Explorer <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </aside>
  );
}

function HeroArticle({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} data-testid={`link-post-${post.id}`} className="group block mb-8">
      {post.coverImageUrl ? (
        <div className="overflow-hidden rounded-xl mb-5 shadow-sm">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-64 md:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />
        </div>
      ) : (
        <div className="w-full h-64 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-5">
          <Newspaper className="w-16 h-16 text-gray-300" />
        </div>
      )}
      <CategoryTag category={post.category} />
      <h1 className="font-heading font-bold text-[26px] md:text-[32px] text-[#222] leading-tight mt-2 mb-3 group-hover:text-rose-600 transition-colors">
        {post.title}
      </h1>
      {post.excerpt && (
        <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
      )}
      <div className="flex items-center gap-2 text-[11px] text-gray-400">
        <span>{format(new Date(post.publishedAt), "d 'tháng' M, yyyy", { locale: vi })}</span>
        <span className="text-gray-200">·</span>
        <ReadTime />
      </div>
    </Link>
  );
}

function ArticleCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      data-testid={`link-post-${post.id}`}
      className="group flex flex-col rounded-xl border border-gray-100 overflow-hidden hover:border-gray-200 hover:shadow-md transition-all duration-300"
    >
      <div className="overflow-hidden bg-gray-100 h-40">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Newspaper className="w-8 h-8 text-gray-300" />
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col gap-1.5 p-4">
        <CategoryTag category={post.category} small />
        <h3 className="font-heading font-bold text-[15px] text-[#222] leading-snug group-hover:text-rose-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        <div className="mt-auto pt-2">
          <ReadTime />
        </div>
      </div>
    </Link>
  );
}

function MainContent({ hero, articles }: { hero?: Post; articles: Post[] }) {
  return (
    <div className="min-w-0">
      {hero && <HeroArticle post={hero} />}

      {articles.length > 0 && (
        <div className="border-t border-gray-100 pt-4">
          <SectionTitle>Bài viết mới</SectionTitle>
          <div className="grid grid-cols-2 gap-4">
            {articles.slice(0, 4).map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-gray-100 flex justify-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-gray-300 rounded-full text-[12px] font-semibold text-gray-600 hover:border-rose-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
            >
              Xem thêm <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function AnnouncementItem({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex gap-3 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 -mx-2 px-2 rounded transition-colors"
    >
      {post.coverImageUrl && (
        <div className="shrink-0 overflow-hidden rounded w-14 h-11 bg-gray-100">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-[12px] font-semibold text-[#222] leading-snug group-hover:text-rose-600 transition-colors line-clamp-2">
          {post.title}
        </p>
        <ReadTime minutes={3} />
      </div>
    </Link>
  );
}

function SidebarRight({ posts }: { posts: Post[] }) {
  const announcements = posts.slice(0, 5);
  return (
    <aside className="hidden lg:block space-y-8">
      <div className="rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6 shadow-md">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2">Blockchain Insights</p>
        <h3 className="font-heading font-bold text-[18px] leading-snug text-white mb-5">
          Exploring Ahead of the Cutting Edge
        </h3>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Khám phá ngay <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div>
        <SectionTitle>Thông báo ngành</SectionTitle>
        <div className="space-y-0">
          {announcements.map((post) => (
            <AnnouncementItem key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-rose-500 hover:text-rose-700 transition-colors"
          >
            Tất cả bài viết <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_260px] gap-8">
        <div className="hidden lg:block space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} className="h-10 w-full" />)}
        </div>
        <div className="space-y-6">
          <Skeleton className="h-80 w-full rounded-xl" />
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <div className="space-y-3 pt-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 w-full" />)}
          </div>
        </div>
        <div className="hidden lg:block space-y-4">
          <Skeleton className="h-40 w-full rounded-xl" />
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const catParam = params.get("cat");

  const { data: allPosts, isLoading } = useListPosts();

  const posts = catParam ? allPosts?.filter((p) => p.category === catParam) : allPosts;

  const heroPost = posts?.[0];
  const articleList = posts?.slice(1) ?? [];

  if (isLoading) return <LoadingSkeleton />;

  if (!posts?.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <Newspaper className="w-12 h-12 text-gray-200 mx-auto mb-4" />
        <p className="text-gray-400 text-sm uppercase tracking-widest" data-testid="text-empty-state">
          Chưa có bài viết nào trong danh mục này
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {catParam && (
        <div className="mb-8 pb-4 border-b border-gray-200">
          <CategoryTag category={catParam} />
          <h1 className="font-heading font-bold text-3xl text-[#222] mt-2">{catParam}</h1>
          <p className="text-gray-400 text-xs mt-1">{posts.length} bài viết</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_260px] gap-10">
        <SidebarLeft posts={allPosts ?? []} />
        <MainContent hero={heroPost} articles={articleList} />
        <SidebarRight posts={allPosts ?? []} />
      </div>

      {/* Mobile: extra list below */}
      <div className="lg:hidden mt-10 pt-6 border-t border-gray-100">
        <SectionTitle>Tất cả bài viết</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {allPosts?.map((post) => (
            <ArticleCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
