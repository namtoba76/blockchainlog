import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-4 border border-border bg-white p-12">
        <AlertCircle className="h-10 w-10 text-primary mx-auto mb-4" />
        <p className="font-heading font-bold text-7xl text-primary mb-2">404</p>
        <h1 className="font-heading font-bold text-2xl uppercase tracking-wide mb-3">
          Không tìm thấy trang
        </h1>
        <p className="text-muted-foreground text-sm mb-8">
          Trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
        </p>
        <Link
          href="/"
          data-testid="link-home"
          className="inline-flex items-center text-sm font-semibold bg-primary text-white px-6 py-3 hover:bg-primary/90 transition-colors uppercase tracking-wide"
        >
          Quay về trang chủ
        </Link>
      </div>
    </div>
  );
}
