import { useRoute, Link } from "wouter";
import { useGetPost, getGetPostQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import DOMPurify from "dompurify";

const CATEGORY_COLORS: Record<string, string> = {
  "Bitcoin": "text-orange-600",
  "Ethereum": "text-indigo-600",
  "DeFi": "text-emerald-600",
  "NFT": "text-pink-600",
  "Altcoin": "text-violet-600",
  "Phân tích": "text-sky-600",
  "Tin tức": "text-rose-600",
};

function renderContent(content: string): string {
  if (!content) return "";
  const isHtml = /<[a-z][\s\S]*>/i.test(content);
  if (isHtml) {
    return DOMPurify.sanitize(content);
  }
  const escaped = content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .split("\n\n")
    .map(p => `<p>${p.replace(/\n/g, "<br/>")}</p>`)
    .join("");
}

export default function PostDetail() {
  const [, params] = useRoute("/posts/:id");
  const id = params?.id ? parseInt(params.id, 10) : 0;
  const { data: post, isLoading } = useGetPost(id, { query: { enabled: !!id, queryKey: getGetPostQueryKey(id) } });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-80 w-full" />
        <div className="space-y-3 pt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-24 max-w-2xl mx-auto px-4">
        <p className="text-gray-400 text-sm uppercase tracking-widest" data-testid="text-not-found">
          Bài viết không tồn tại hoặc đã bị xóa
        </p>
        <Link
          href="/"
          data-testid="link-back-home"
          className="mt-6 inline-flex items-center text-sm font-semibold bg-black text-white px-5 py-2.5 rounded hover:bg-black/80 transition-colors"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const catColor = CATEGORY_COLORS[post.category ?? ""] ?? "text-rose-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 py-6"
    >
      <div className="max-w-3xl mx-auto">
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <Link href="/" data-testid="link-back" className="hover:text-black transition-colors flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Trang chủ
          </Link>
          <ChevronRight className="w-3 h-3" />
          {post.category && (
            <Link href={`/?cat=${post.category}`} className="hover:text-black transition-colors">
              {post.category}
            </Link>
          )}
        </nav>

        <header className="mb-8">
          {post.category && (
            <span className={`text-[11px] font-bold uppercase tracking-widest block mb-3 ${catColor}`}>
              {post.category}
            </span>
          )}

          <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mb-5">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-lg text-gray-500 leading-relaxed border-l-2 border-black pl-4 mb-5">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-4 text-xs text-gray-400 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <time>{format(new Date(post.publishedAt), "dd 'tháng' MM yyyy", { locale: vi })}</time>
            </div>
            <span>·</span>
            <span>3 phút đọc</span>
          </div>
        </header>

        {post.coverImageUrl && (
          <div className="mb-8 overflow-hidden rounded">
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="w-full h-auto object-cover max-h-[520px]"
            />
          </div>
        )}

        <div
          className="prose prose-lg max-w-none
            prose-headings:font-heading prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:border-b prose-h2:border-gray-200 prose-h2:pb-2
            prose-p:text-gray-700 prose-p:leading-relaxed
            prose-a:text-black prose-a:font-semibold prose-a:underline prose-a:decoration-gray-300 hover:prose-a:decoration-black
            prose-blockquote:border-l-2 prose-blockquote:border-black prose-blockquote:text-gray-500 prose-blockquote:not-italic prose-blockquote:pl-4
            prose-strong:text-black
            prose-img:rounded prose-img:border prose-img:border-gray-200"
          data-testid="post-content"
          dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
        />

        <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-gray-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Xem thêm tin tức
          </Link>
          {post.category && (
            <Link
              href={`/?cat=${post.category}`}
              className="text-xs font-bold uppercase tracking-widest text-black border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition-colors"
            >
              {post.category} →
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
