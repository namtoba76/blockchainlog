import { Link } from "wouter";
import { useListPosts } from "@workspace/api-client-react";
import { deletePost } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin-layout";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  Bitcoin: "bg-orange-100 text-orange-700",
  Ethereum: "bg-indigo-100 text-indigo-700",
  DeFi: "bg-emerald-100 text-emerald-700",
  NFT: "bg-pink-100 text-pink-700",
  Altcoin: "bg-violet-100 text-violet-700",
  "Phân tích": "bg-sky-100 text-sky-700",
  "Tin tức": "bg-rose-100 text-rose-700",
};

export default function AdminPosts() {
  const { adminKey, verified } = useAdminAuth();
  const queryClient = useQueryClient();

  const { data: posts, isLoading, isError } = useListPosts({
    query: { enabled: verified },
  });

  const handleDelete = async (id: number, title: string) => {
    if (!window.confirm(`Bạn có chắc muốn xóa bài viết "${title}" không?`)) {
      return;
    }
    try {
      await deletePost(id, {
        headers: { "X-Admin-Key": adminKey ?? "" },
      });
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    } catch {
      alert("Xóa bài viết thất bại. Vui lòng thử lại.");
    }
  };

  if (!verified) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý bài viết</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {posts ? `${posts.length} bài viết` : "Đang tải..."}
          </p>
        </div>
        <Link href="/admin/posts/new">
          <a className="inline-flex items-center gap-2 bg-black text-white text-sm font-semibold px-4 py-2 rounded hover:bg-black/80 transition-colors">
            <Plus className="w-4 h-4" />
            Viết bài mới
          </a>
        </Link>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded p-4 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-1/4" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 text-sm">
          Không thể tải danh sách bài viết. Vui lòng thử lại.
        </div>
      )}

      {posts && posts.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg mb-2">Chưa có bài viết nào</p>
          <Link href="/admin/posts/new">
            <a className="text-sm text-black underline underline-offset-2">
              Viết bài đầu tiên
            </a>
          </Link>
        </div>
      )}

      {posts && posts.length > 0 && (
        <div className="bg-white border border-gray-200 rounded divide-y divide-gray-100">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  {post.category && (
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        CATEGORY_COLORS[post.category] ?? "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {post.category}
                    </span>
                  )}
                  <span className="text-xs text-gray-400">
                    {post.publishedAt
                      ? formatDistanceToNow(new Date(post.publishedAt), {
                          addSuffix: true,
                          locale: vi,
                        })
                      : ""}
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-800 truncate">
                  {post.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link href={`/admin/posts/${post.id}/edit`}>
                  <a
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded hover:bg-blue-50"
                    title="Sửa bài"
                  >
                    <Pencil className="w-4 h-4" />
                  </a>
                </Link>
                <button
                  onClick={() => handleDelete(post.id, post.title)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded hover:bg-red-50"
                  title="Xóa bài"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
