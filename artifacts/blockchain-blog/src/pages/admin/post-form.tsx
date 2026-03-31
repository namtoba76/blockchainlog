import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { useGetPost } from "@workspace/api-client-react";
import { createPost, updatePost } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin-layout";
import { RichTextEditor } from "@/components/rich-text-editor";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

const CATEGORIES = [
  "Bitcoin",
  "Ethereum",
  "DeFi",
  "NFT",
  "Altcoin",
  "Phân tích",
  "Tin tức",
];

export default function AdminPostForm() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const adminKey = localStorage.getItem("admin_key") ?? "";

  const [isEditMatch, params] = useRoute("/admin/posts/:id/edit");
  const postId = isEditMatch && params?.id ? parseInt(params.id, 10) : null;
  const isEditing = postId !== null;

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!adminKey) {
      navigate("/admin");
    }
  }, [adminKey, navigate]);

  const { data: existingPost, isLoading: postLoading } = useGetPost(
    postId ?? 0,
    { query: { enabled: isEditing && !isNaN(postId ?? NaN) } }
  );

  useEffect(() => {
    if (existingPost) {
      setTitle(existingPost.title ?? "");
      setCategory(existingPost.category ?? "");
      setCoverImageUrl(existingPost.coverImageUrl ?? "");
      setExcerpt(existingPost.excerpt ?? "");
      setContent(existingPost.content ?? "");
    }
  }, [existingPost]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Tiêu đề không được để trống.");
      return;
    }
    if (!content.trim() || content === "<p></p>") {
      setError("Nội dung không được để trống.");
      return;
    }
    setError("");
    setSaving(true);

    const payload = {
      title: title.trim(),
      content,
      excerpt: excerpt.trim() || null,
      category: category || null,
      coverImageUrl: coverImageUrl.trim() || null,
    };

    const headers = { "X-Admin-Key": adminKey };

    try {
      if (isEditing && postId !== null) {
        await updatePost(postId, payload, { headers });
      } else {
        await createPost(payload, { headers });
      }
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      navigate("/admin/posts");
    } catch {
      setError("Lưu bài viết thất bại. Vui lòng thử lại.");
    } finally {
      setSaving(false);
    }
  };

  if (isEditing && postLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-20 text-gray-400">
          <Loader2 className="w-6 h-6 animate-spin mr-2" />
          Đang tải bài viết...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/admin/posts")}
          className="p-1.5 text-gray-400 hover:text-gray-700 transition-colors rounded hover:bg-gray-100"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditing ? "Sửa bài viết" : "Viết bài mới"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white border border-gray-200 rounded p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Tiêu đề <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tiêu đề bài viết..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Danh mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-white"
              >
                <option value="">-- Chọn danh mục --</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                URL ảnh bìa
              </label>
              <input
                type="url"
                value={coverImageUrl}
                onChange={(e) => setCoverImageUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Tóm tắt
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Một đoạn tóm tắt ngắn về bài viết (hiển thị trên trang chủ)..."
              rows={2}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors resize-none"
            />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded">
          <div className="px-5 pt-4 pb-2 border-b border-gray-100">
            <label className="block text-sm font-semibold text-gray-700">
              Nội dung <span className="text-red-500">*</span>
            </label>
          </div>
          <RichTextEditor
            value={content}
            onChange={setContent}
            placeholder="Bắt đầu viết nội dung bài viết..."
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-red-700 text-sm">
            {error}
          </div>
        )}

        {coverImageUrl && (
          <div className="bg-white border border-gray-200 rounded p-3">
            <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest">Xem trước ảnh bìa</p>
            <img
              src={coverImageUrl}
              alt="Ảnh bìa xem trước"
              className="w-full max-h-48 object-cover rounded"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-black text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-black/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? "Đang lưu..." : isEditing ? "Cập nhật bài viết" : "Đăng bài"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/posts")}
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors px-4 py-2.5 border border-gray-200 rounded hover:border-gray-400"
          >
            Hủy
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
