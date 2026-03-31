import { useLocation } from "wouter";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [, navigate] = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("admin_key");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noopener noreferrer" className="font-bold text-lg tracking-tight leading-none">
              blockchain<span className="text-gray-400 font-normal">log</span>
            </a>
            <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase tracking-widest">
              Admin
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors border border-gray-200 px-3 py-1.5 rounded hover:border-gray-400"
          >
            Đăng xuất
          </button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
