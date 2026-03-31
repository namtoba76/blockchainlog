import { useState, useMemo } from "react";
import { Link } from "wouter";
import { useListPosts, type Post } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Search, Clock, Bookmark, FileText, ArrowLeft, ChevronRight } from "lucide-react";

const TABS = ["Tất cả", "Bitcoin", "Ethereum", "DeFi", "NFT", "Altcoin", "Phân tích", "Tin tức"];

const CAT_COLOR: Record<string, string> = {
  Bitcoin: "text-orange-400",
  Ethereum: "text-indigo-400",
  DeFi: "text-emerald-400",
  NFT: "text-pink-400",
  Altcoin: "text-violet-400",
  "Phân tích": "text-sky-400",
  "Tin tức": "text-rose-400",
};

const CAT_BORDER: Record<string, string> = {
  Bitcoin: "border-orange-500/60 shadow-orange-500/20",
  Ethereum: "border-indigo-500/60 shadow-indigo-500/20",
  DeFi: "border-emerald-500/60 shadow-emerald-500/20",
  NFT: "border-pink-500/60 shadow-pink-500/20",
  Altcoin: "border-violet-500/60 shadow-violet-500/20",
  "Phân tích": "border-sky-500/60 shadow-sky-500/20",
  "Tin tức": "border-rose-500/60 shadow-rose-500/20",
};

function LearnCard({ post }: { post: Post }) {
  const color = CAT_COLOR[post.category ?? ""] ?? "text-rose-400";
  const glow = CAT_BORDER[post.category ?? ""] ?? "border-rose-500/60 shadow-rose-500/20";
  return (
    <Link
      href={`/posts/${post.id}`}
      className={`group flex flex-col bg-[#111827] border border-white/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-opacity-100 hover:shadow-lg transition-all duration-300 ${glow}`}
    >
      <div className="overflow-hidden h-48 bg-gray-900">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 opacity-90 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <FileText className="w-12 h-12 text-gray-600" />
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-2 p-5">
        <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <span>Học</span>
          <ChevronRight className="w-3 h-3" />
          <span>Giải thích</span>
          <ChevronRight className="w-3 h-3" />
          <span className={color}>{post.category}</span>
        </div>

        <h3 className="font-bold text-[15px] text-white leading-snug group-hover:text-blue-300 transition-colors line-clamp-2">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="text-[12px] text-gray-400 leading-relaxed line-clamp-2">{post.excerpt}</p>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <Clock className="w-3 h-3" />
            <span>3 phút đọc</span>
          </div>
          <button
            onClick={(e) => e.preventDefault()}
            className="text-gray-600 hover:text-blue-400 transition-colors"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}

function CardSkeleton() {
  return (
    <div className="flex flex-col bg-[#111827] border border-white/5 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-800" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-gray-700 rounded w-1/3" />
        <div className="h-5 bg-gray-700 rounded w-full" />
        <div className="h-4 bg-gray-700 rounded w-3/4" />
        <div className="h-3 bg-gray-700 rounded w-1/4 mt-4" />
      </div>
    </div>
  );
}

export default function Learn() {
  const [activeTab, setActiveTab] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(9);

  const { data: allPosts, isLoading } = useListPosts();

  const filtered = useMemo(() => {
    let list = allPosts ?? [];
    if (activeTab !== "Tất cả") list = list.filter((p) => p.category === activeTab);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.excerpt ?? "").toLowerCase().includes(q) ||
          (p.category ?? "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [allPosts, activeTab, query]);

  const shown = filtered.slice(0, visible);

  return (
    <div className="min-h-screen bg-[#0b0f19]">
      {/* Subtle grid pattern background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.8) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 py-10">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-blue-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-3 h-3" /> Trang chủ
        </Link>

        {/* Header */}
        <div className="flex items-start gap-4 mb-8">
          <div className="shrink-0 w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-[28px] font-bold text-white tracking-tight">Explainers</h1>
            <p className="text-[13px] text-gray-400 mt-0.5">
              Thế giới Blockchain & Crypto được giải thích đơn giản
            </p>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setVisible(9); }}
            placeholder="Tôi muốn tìm hiểu về..."
            className="w-full bg-[#111827] border border-white/10 rounded-full py-3 pl-5 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)] transition-all"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        </div>

        {/* Category tabs */}
        <div className="flex gap-1 mb-8 overflow-x-auto pb-1 scrollbar-none">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setVisible(9); }}
              className={`shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                activeTab === tab
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Count */}
        {!isLoading && (
          <p className="text-[11px] text-gray-600 uppercase tracking-widest mb-6">
            {filtered.length} bài viết
          </p>
        )}

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => <CardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center">
            <FileText className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 text-sm">Không tìm thấy bài viết nào</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {shown.map((post) => (
                <LearnCard key={post.id} post={post} />
              ))}
            </div>

            {visible < filtered.length && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => setVisible((v) => v + 6)}
                  className="px-8 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-full text-sm text-white font-semibold transition-all"
                >
                  Tải thêm
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
