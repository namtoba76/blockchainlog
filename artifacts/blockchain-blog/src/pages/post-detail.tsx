import { useRoute, useLocation, Link } from "wouter";
import { useGetPost, useDeletePost, getListPostsQueryKey, getGetPostQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { motion } from "framer-motion";
import { Edit, Trash2, ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import DOMPurify from "dompurify";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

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
  const [, setLocation] = useLocation();
  const id = params?.id ? parseInt(params.id, 10) : 0;
  const { data: post, isLoading } = useGetPost(id, { query: { enabled: !!id, queryKey: getGetPostQueryKey(id) } });
  const deletePost = useDeletePost();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-10 w-3/4" />
        <div className="space-y-3 pt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-24 border border-dashed border-border max-w-2xl mx-auto">
        <p className="text-muted-foreground text-sm uppercase tracking-widest" data-testid="text-not-found">
          Bài viết không tồn tại hoặc đã bị xóa
        </p>
        <Link
          href="/"
          data-testid="link-back-home"
          className="mt-6 inline-flex items-center text-sm font-semibold bg-primary text-white px-5 py-2 hover:bg-primary/90 transition-colors uppercase tracking-wide"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    deletePost.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Đã xóa bài viết", description: "Bài viết đã được xóa thành công." });
        queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() });
        setLocation("/");
      },
      onError: () => {
        toast({ title: "Lỗi", description: "Không thể xóa bài viết này.", variant: "destructive" });
      }
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          data-testid="link-back"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại
        </Link>
        <div className="flex gap-2">
          <Link
            href={`/posts/${id}/edit`}
            data-testid="link-edit"
            className="inline-flex items-center gap-1.5 text-sm font-semibold border border-primary text-primary hover:bg-primary hover:text-white px-3 py-1.5 transition-colors"
          >
            <Edit className="w-3.5 h-3.5" /> Chỉnh sửa
          </Link>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                data-testid="button-delete-post"
                variant="outline"
                className="text-sm font-semibold border-destructive text-destructive hover:bg-destructive hover:text-white h-auto px-3 py-1.5 rounded-none"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Xóa
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-white rounded-none">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-foreground font-heading font-bold uppercase">
                  Xác nhận xóa bài viết?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  Hành động này không thể hoàn tác. Bài viết sẽ bị xóa vĩnh viễn.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-none border-border hover:bg-accent font-semibold">
                  Hủy bỏ
                </AlertDialogCancel>
                <AlertDialogAction
                  data-testid="button-confirm-delete"
                  onClick={handleDelete}
                  className="bg-destructive text-white font-semibold hover:bg-destructive/90 rounded-none"
                >
                  Xóa bài viết
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <header className="mb-8 pb-6 border-b border-border">
        {post.category && (
          <span className="text-xs font-semibold uppercase tracking-widest text-primary block mb-3">
            {post.category}
          </span>
        )}
        <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight tracking-tight mb-4">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-xl text-muted-foreground leading-relaxed border-l-4 border-primary pl-4 py-1">
            {post.excerpt}
          </p>
        )}
        <time className="mt-4 text-sm text-muted-foreground flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          {format(new Date(post.publishedAt), "dd MMMM yyyy 'lúc' HH:mm", { locale: vi })}
        </time>
      </header>

      {post.coverImageUrl && (
        <div className="mb-10 border border-border overflow-hidden">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-auto object-cover max-h-[520px]"
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-blockquote:not-italic prose-img:border prose-img:border-border"
        data-testid="post-content"
        dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
      />

      <div className="mt-12 pt-6 border-t border-border flex items-center justify-between text-muted-foreground text-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold bg-primary text-white px-5 py-2 hover:bg-primary/90 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Xem thêm bài viết
        </Link>
        <span className="text-xs text-muted-foreground">#{post.id.toString().padStart(6, '0')}</span>
      </div>
    </motion.article>
  );
}
