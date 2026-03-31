import { Link, useSearch } from "wouter";
import { useListPosts, type Post } from "@workspace/api-client-react";
import { format, formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  "Bitcoin": "text-orange-600",
  "Ethereum": "text-indigo-600",
  "DeFi": "text-emerald-600",
  "NFT": "text-pink-600",
  "Altcoin": "text-violet-600",
  "Phân tích": "text-sky-600",
  "Tin tức": "text-rose-600",
};

function CategoryLabel({ category }: { category?: string | null }) {
  const color = CATEGORY_COLORS[category ?? ""] ?? "text-rose-600";
  return (
    <span className={`text-[11px] font-bold uppercase tracking-widest ${color}`}>
      {category || "Tin tức"}
    </span>
  );
}

function TimeAgo({ date }: { date: string }) {
  return (
    <span className="text-[11px] text-gray-400">
      {formatDistanceToNow(new Date(date), { addSuffix: true, locale: vi })}
    </span>
  );
}

function HeroArticle({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} data-testid={`link-post-${post.id}`} className="group block">
      <div className="relative overflow-hidden bg-gray-100">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-72 md:h-96 object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-72 md:h-96 bg-gray-200 flex items-center justify-center">
            <span className="font-heading text-6xl font-bold text-gray-300">{post.category?.substring(0,3) || "BLC"}</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <CategoryLabel category={post.category} />
          <h2 className="text-white font-heading font-bold text-2xl md:text-3xl leading-tight mt-1 group-hover:text-white/90 transition-colors">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="text-white/70 text-sm mt-2 line-clamp-2 hidden md:block">{post.excerpt}</p>
          )}
          <div className="mt-3 flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-white/50" />
            <span className="text-white/50 text-xs">{format(new Date(post.publishedAt), "dd 'tháng' MM yyyy", { locale: vi })}</span>
            <span className="text-white/30 text-xs ml-2">· 3 phút đọc</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function MediumCard({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} data-testid={`link-post-${post.id}`} className="group flex flex-col">
      <div className="overflow-hidden bg-gray-100">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-44 object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-44 bg-gray-200 flex items-center justify-center">
            <span className="font-heading text-4xl font-bold text-gray-300">{post.category?.substring(0,3) || "BLC"}</span>
          </div>
        )}
      </div>
      <div className="pt-3 flex-1 flex flex-col">
        <CategoryLabel category={post.category} />
        <h3 className="font-heading font-bold text-[17px] leading-snug mt-1 group-hover:text-gray-600 transition-colors line-clamp-3">
          {post.title}
        </h3>
        <div className="mt-auto pt-3 flex items-center gap-1.5">
          <Clock className="w-3 h-3 text-gray-400" />
          <TimeAgo date={post.publishedAt} />
          <span className="text-gray-300 text-xs ml-1">· 3 phút đọc</span>
        </div>
      </div>
    </Link>
  );
}

function ListItem({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} data-testid={`link-post-${post.id}`} className="group flex gap-4 py-4 border-b border-gray-100 last:border-b-0">
      {post.coverImageUrl && (
        <div className="shrink-0 overflow-hidden w-20 h-16 bg-gray-100 rounded">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <CategoryLabel category={post.category} />
        <h4 className="font-heading font-bold text-sm leading-snug mt-0.5 group-hover:text-gray-600 transition-colors line-clamp-2">
          {post.title}
        </h4>
        <div className="mt-1.5 flex items-center gap-1">
          <Clock className="w-2.5 h-2.5 text-gray-400" />
          <TimeAgo date={post.publishedAt} />
        </div>
      </div>
    </Link>
  );
}

function SidebarListItem({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} className="group flex gap-3 py-3 border-b border-gray-100 last:border-b-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-[10px] text-rose-600 font-bold uppercase tracking-widest">{post.category}</span>
        </div>
        <h4 className="font-heading font-bold text-[13px] leading-snug group-hover:text-gray-600 transition-colors line-clamp-2">
          {post.title}
        </h4>
        <TimeAgo date={post.publishedAt} />
      </div>
    </Link>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <h2 className="text-sm font-bold uppercase tracking-widest text-black">{children}</h2>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

const DISCOVER_ITEMS = [
  { title: "Khóa học DeFi cơ bản cho người mới bắt đầu", tag: "HỌC TẬP" },
  { title: "Hướng dẫn lưu trữ Bitcoin an toàn với ví lạnh", tag: "HƯỚNG DẪN" },
  { title: "Podcast: Tương lai của Web3 tại Đông Nam Á", tag: "PODCAST" },
];

export default function Home() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const catParam = params.get("cat");

  const { data: allPosts, isLoading } = useListPosts();

  const posts = catParam
    ? allPosts?.filter(p => p.category === catParam)
    : allPosts;

  const heroPost = posts?.[0];
  const secondaryPosts = posts?.slice(1, 3) ?? [];
  const listPosts = posts?.slice(3) ?? [];
  const sidebarPosts = allPosts?.slice(0, 8) ?? [];
  const leftPosts = allPosts?.slice(0, 10) ?? [];

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-8">
          <div className="space-y-4">
            {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-14 w-full" />)}
          </div>
          <div className="space-y-6">
            <Skeleton className="h-96 w-full" />
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
          <div className="space-y-4">
            {[1,2,3,4].map(i => <Skeleton key={i} className="h-16 w-full" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!posts?.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest" data-testid="text-empty-state">
          Chưa có bài viết nào trong danh mục này
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {catParam && (
        <div className="mb-6 pb-4 border-b border-gray-200">
          <h1 className="font-heading font-bold text-2xl uppercase tracking-widest text-black">{catParam}</h1>
          <p className="text-gray-400 text-xs mt-1">{posts.length} bài viết</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-8">
        <aside className="hidden lg:block">
          <SectionHeading>Tin mới nhất</SectionHeading>
          <div>
            {leftPosts.map(post => (
              <SidebarListItem key={post.id} post={post} />
            ))}
          </div>
        </aside>

        <div className="min-w-0">
          {heroPost && (
            <div className="mb-6">
              <HeroArticle post={heroPost} />
            </div>
          )}

          {secondaryPosts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
              {secondaryPosts.map(post => (
                <MediumCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {listPosts.length > 0 && (
            <div>
              <SectionHeading>Xem thêm</SectionHeading>
              <div className="space-y-0">
                {listPosts.map(post => (
                  <ListItem key={post.id} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <SectionHeading>Khám phá</SectionHeading>
          <div className="bg-gray-950 rounded p-4 mb-6">
            <p className="text-white/60 text-[11px] uppercase tracking-widest mb-2">Kiến thức blockchain</p>
            <p className="text-white font-heading font-bold text-base leading-snug">
              Học cách đầu tư crypto an toàn và hiệu quả
            </p>
            <a href="#" className="mt-3 inline-flex items-center text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-widest">
              Khám phá ngay →
            </a>
          </div>

          <div className="space-y-3 mb-8">
            {DISCOVER_ITEMS.map((item, i) => (
              <div key={i} className="p-3 border border-gray-100 hover:border-gray-300 transition-colors rounded cursor-pointer">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-600">{item.tag}</span>
                <p className="text-sm font-heading font-bold leading-snug mt-1">{item.title}</p>
              </div>
            ))}
          </div>

          <SectionHeading>Thông báo ngành</SectionHeading>
          <div>
            {sidebarPosts.slice(0, 5).map(post => (
              <SidebarListItem key={post.id} post={post} />
            ))}
          </div>
        </aside>
      </div>

      <div className="lg:hidden mt-8">
        <SectionHeading>Tin mới nhất</SectionHeading>
        <div className="space-y-0">
          {leftPosts.slice(3).map(post => (
            <ListItem key={post.id} post={post} />
          ))}
        </div>
      </div>

      {allPosts && allPosts.length > 0 && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <SectionHeading>Tất cả bài viết</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPosts.map(post => (
              <Link
                key={post.id}
                href={`/posts/${post.id}`}
                className="group flex gap-4 p-4 border border-gray-100 rounded hover:border-gray-300 hover:shadow-sm transition-all"
              >
                {post.coverImageUrl && (
                  <div className="shrink-0 overflow-hidden w-24 h-20 rounded bg-gray-100">
                    <img
                      src={post.coverImageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <CategoryLabel category={post.category} />
                    <h4 className="font-bold text-sm leading-snug mt-0.5 group-hover:text-gray-600 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Clock className="w-2.5 h-2.5 text-gray-400" />
                    <TimeAgo date={post.publishedAt} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
