import { useState, useEffect } from "react";
import { useLocation } from "wouter";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [, navigate] = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem("admin_key");
    if (!stored) return;

    fetch("/api/admin/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Admin-Key": stored },
      body: JSON.stringify({}),
    })
      .then((res) => {
        if (res.ok) {
          navigate("/admin/posts");
        } else {
          localStorage.removeItem("admin_key");
        }
      })
      .catch(() => {
        localStorage.removeItem("admin_key");
      });
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Key": password,
        },
        body: JSON.stringify({}),
      });
      if (res.ok) {
        localStorage.setItem("admin_key", password);
        navigate("/admin/posts");
      } else {
        setError("Mật khẩu không đúng. Vui lòng thử lại.");
      }
    } catch {
      setError("Không thể kết nối đến máy chủ. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white border border-gray-200 shadow-sm rounded w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <p className="font-bold text-2xl tracking-tight leading-none mb-1">
            blockchain<span className="text-gray-400 font-normal">log</span>
          </p>
          <p className="text-sm text-gray-500">Khu vực quản trị</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Mật khẩu Admin
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
              autoFocus
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-black text-white text-sm font-semibold py-2.5 rounded hover:bg-black/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Đang xác thực..." : "Đăng nhập"}
          </button>
        </form>

        <p className="text-center mt-6">
          <a href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
            ← Quay về trang chủ
          </a>
        </p>
      </div>
    </div>
  );
}
