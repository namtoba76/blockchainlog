import { Link, useSearch } from "wouter";
import { useListPosts, type Post } from "@workspace/api-client-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, ArrowRight, Newspaper, ChevronRight } from "lucide-react";

const CATEGORY_COLOR: Record<string, string> = {
  Bitcoin: "text-orange-500",
  Ethereum: "text-indigo-500",
  DeFi: "text-emerald-500",
  NFT: "text-pink-500",
  Altcoin: "text-violet-500",
  "Phân tích": "text-sky-500",
  "Tin tức": "text-rose-500",
};

function CategoryLabel({ category }: { category?: string | null }) {
  const cls = CATEGORY_COLOR[category ?? ""] ?? "text-rose-500";
  return (
    <span className={`text-[11px] font-bold uppercase tracking-widest ${cls}`}>
      {category || "Tin tức"}
    </span>
  );
}

function ReadTime({ minutes = 3 }: { minutes?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-gray-400">
      <Clock className="w-3 h-3" />
      {minutes} min read
    </span>
  );
}

function MetaRow({ post }: { post: Post }) {
  return (
    <div className="flex items-center gap-2 text-[11px] text-gray-400 mt-1">
      <span>{format(new Date(post.publishedAt), "MMM d, yyyy")}</span>
      <span className="text-gray-300">·</span>
      <ReadTime />
    </div>
  );
}

/* ─── LEFT SIDEBAR ───────────────────────────────────────────────────────── */
function SidebarLeft({ posts }: { posts: Post[] }) {
  return (
    <aside className="hidden lg:flex flex-col border-r border-gray-100 pr-6">
      <div className="mb-3">
        <h2 className="font-heading font-bold text-[16px] text-[#222]">News Explorer</h2>
        <p className="text-[11px] text-gray-400 mt-0.5">Tổng hợp blockchain Việt Nam</p>
      </div>

      <div className="flex-1 overflow-y-auto max-h-[560px]">
        {posts.map((post, i) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="group block py-3 border-b border-gray-100 last:border-b-0 hover:bg-rose-50/40 -mx-1 px-1 rounded transition-colors"
          >
            <span className="block text-[10px] font-semibold text-rose-500 mb-0.5">
              {format(new Date(post.publishedAt), "MMM d, h:mm a")}
            </span>
            <span className="block text-[12.5px] font-medium text-[#333] leading-snug group-hover:text-rose-600 transition-colors line-clamp-2">
              {post.title}
            </span>
          </Link>
        ))}
      </div>

      <div className="pt-3 mt-2 border-t border-gray-100">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-700 hover:text-rose-500 transition-colors"
        >
          News Explorer <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </aside>
  );
}

/* ─── CENTER: HERO ────────────────────────────────────────────────────────── */
function HeroImage({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} data-testid={`link-post-${post.id}`} className="group block">
      <div className="overflow-hidden bg-gray-100 w-full aspect-[16/9] mb-0">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <Newspaper className="w-16 h-16 text-gray-400" />
          </div>
        )}
      </div>
    </Link>
  );
}

/* ─── CENTER: 2-COL FEATURED ROW ─────────────────────────────────────────── */
function FeaturedLeft({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      {post.coverImageUrl && (
        <div className="overflow-hidden bg-gray-100 w-full h-36 mb-2">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </div>
      )}
      <CategoryLabel category={post.category} />
      <h3 className="font-heading font-bold text-[16px] text-[#222] leading-snug mt-1 group-hover:text-rose-600 transition-colors line-clamp-3">
        {post.title}
      </h3>
      <MetaRow post={post} />
    </Link>
  );
}

function FeaturedRight({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} className="group block border-l border-gray-100 pl-5">
      <CategoryLabel category={post.category} />
      <h2 className="font-heading font-bold text-[22px] text-[#111] leading-snug mt-1 mb-1 group-hover:text-rose-600 transition-colors line-clamp-4">
        {post.title}
      </h2>
      {post.excerpt && (
        <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2 mb-1">{post.excerpt}</p>
      )}
      <MetaRow post={post} />
    </Link>
  );
}

/* ─── CENTER: TEXT LIST ITEM ─────────────────────────────────────────────── */
function ArticleListRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex flex-col gap-0.5 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50/60 -mx-1 px-1 rounded transition-colors"
    >
      <CategoryLabel category={post.category} />
      <h3 className="font-heading font-semibold text-[15px] text-[#222] leading-snug group-hover:text-rose-600 transition-colors line-clamp-2">
        {post.title}
      </h3>
      <MetaRow post={post} />
    </Link>
  );
}

/* ─── CENTER COLUMN ──────────────────────────────────────────────────────── */
function MainContent({ posts }: { posts: Post[] }) {
  const hero = posts[0];
  const featLeft = posts[1];
  const featRight = posts[2];
  const listItems = posts.slice(3, 7);

  if (!hero) return null;

  return (
    <div className="min-w-0 border-x border-gray-100 px-6">
      {/* Hero image */}
      <HeroImage post={hero} />

      {/* 2-col featured row */}
      {(featLeft || featRight) && (
        <div className="grid grid-cols-2 gap-0 mt-4 pb-4 border-b border-gray-100">
          {featLeft && <FeaturedLeft post={featLeft} />}
          {featRight && <FeaturedRight post={featRight} />}
        </div>
      )}

      {/* Text-only article list */}
      {listItems.length > 0 && (
        <div className="mt-0">
          {listItems.map((post) => (
            <ArticleListRow key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* All News link */}
      <div className="pt-3 mt-2 border-t border-gray-100">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-700 hover:text-rose-500 transition-colors"
        >
          Xem thêm <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

/* ─── RIGHT SIDEBAR ──────────────────────────────────────────────────────── */
function AnnouncementRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex gap-3 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50/60 -mx-1 px-1 rounded transition-colors"
    >
      {post.coverImageUrl && (
        <div className="shrink-0 w-14 h-11 overflow-hidden bg-gray-100">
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
        <MetaRow post={post} />
      </div>
    </Link>
  );
}

function SidebarRight({ posts }: { posts: Post[] }) {
  const announcements = posts.slice(0, 5);
  return (
    <aside className="hidden lg:flex flex-col pl-6 border-l border-gray-100">
      {/* Discover card */}
      <div className="mb-6">
        <h2 className="font-heading font-bold text-[16px] text-[#222]">Khám phá</h2>
        <p className="text-[11px] text-gray-400 mt-0.5 mb-3 leading-relaxed">
          Nghe, xem, học và tham gia cùng cộng đồng blockchain Việt Nam
        </p>
        <div className="rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white p-5 shadow-md">
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/40 mb-3">Blockchain Insights</p>
          <h3 className="font-heading font-bold text-[17px] leading-snug text-white mb-4">
            Exploring Ahead of the Cutting Edge
          </h3>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-rose-400 hover:text-rose-300 transition-colors"
          >
            Khám phá ngay <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Industry Announcements */}
      <div>
        <h2 className="font-heading font-bold text-[16px] text-[#222]">Thông báo ngành</h2>
        <p className="text-[11px] text-gray-400 mt-0.5 mb-3">Tin tức mới nhất từ các dự án</p>
        <div>
          {announcements.map((post) => (
            <AnnouncementRow key={post.id} post={post} />
          ))}
        </div>
        <div className="pt-3 mt-2 border-t border-gray-100">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-700 hover:text-rose-500 transition-colors"
          >
            Tất cả bài viết <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

/* ─── HOMEPAGE LEARN SECTION ─────────────────────────────────────────────── */
function LearnCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex flex-col bg-[#111827] border border-white/5 rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:border-blue-500/40 hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] transition-all duration-300"
    >
      <div className="overflow-hidden h-44 bg-gray-900">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 opacity-90 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <Newspaper className="w-10 h-10 text-gray-600" />
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col gap-2 p-5">
        <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">
          <span>Học</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-blue-400">{post.category}</span>
        </div>
        <h3 className="font-bold text-[15px] text-white leading-snug group-hover:text-blue-300 transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-[12px] text-gray-400 leading-relaxed line-clamp-2">{post.excerpt}</p>
        )}
        <div className="mt-auto pt-3 flex items-center gap-1.5 text-[11px] text-gray-500">
          <Clock className="w-3 h-3" />
          <span>3 phút đọc</span>
        </div>
      </div>
    </Link>
  );
}

function LearnSection({ posts }: { posts: Post[] }) {
  const featured = posts.slice(0, 3);
  if (!featured.length) return null;
  return (
    <section className="relative w-full bg-[#0b1220] mt-10 overflow-hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.8) 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-[32px] font-bold text-white tracking-tight">Học</h2>
          <p className="text-[14px] text-gray-400 mt-2">
            Tìm hiểu những khái niệm kỹ thuật cốt lõi của Web3 & Blockchain
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((post) => (
            <LearnCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 px-7 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-full text-sm font-semibold text-white transition-all"
          >
            Tất cả bài học <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_270px] gap-0">
        <div className="hidden lg:block space-y-3 pr-6 border-r border-gray-100">
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
        </div>
        <div className="space-y-4 px-6">
          <Skeleton className="aspect-video w-full" />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-14 w-full" />)}
        </div>
        <div className="hidden lg:block space-y-3 pl-6 border-l border-gray-100">
          <Skeleton className="h-36 w-full rounded-lg" />
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-14 w-full" />)}
        </div>
      </div>
    </div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */
export default function Home() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const catParam = params.get("cat");

  const { data: allPosts, isLoading } = useListPosts();

  const posts = catParam ? allPosts?.filter((p) => p.category === catParam) : allPosts;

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
    <>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {catParam && (
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h1 className="font-heading font-bold text-3xl text-[#222]">{catParam}</h1>
            <p className="text-gray-400 text-xs mt-1">{posts.length} bài viết</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_270px]">
          <SidebarLeft posts={allPosts ?? []} />
          <MainContent posts={posts ?? []} />
          <SidebarRight posts={allPosts ?? []} />
        </div>

        {/* Mobile fallback */}
        <div className="lg:hidden mt-8 pt-6 border-t border-gray-100 space-y-0">
          {posts.map((post) => (
            <ArticleListRow key={post.id} post={post} />
          ))}
        </div>
      </div>

      <LearnSection posts={allPosts ?? []} />
    </>
  );
}
