import { useRoute, useLocation, Link } from "wouter";
import { useGetPost, useDeletePost, getListPostsQueryKey, getGetPostQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Terminal, Edit, Trash2, ArrowLeft, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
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
        <Skeleton className="h-10 w-32 bg-card" />
        <Skeleton className="h-96 w-full bg-card" />
        <Skeleton className="h-12 w-3/4 bg-card" />
        <div className="space-y-4 pt-8">
          <Skeleton className="h-4 w-full bg-card" />
          <Skeleton className="h-4 w-full bg-card" />
          <Skeleton className="h-4 w-5/6 bg-card" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-20 border border-dashed border-border bg-card/20 max-w-2xl mx-auto">
        <p className="font-mono text-muted-foreground uppercase" data-testid="text-not-found">
          {'// LỖI: BÀI VIẾT KHÔNG TỒN TẠI HOẶC ĐÃ BỊ XÓA'}
        </p>
        <Link 
          href="/" 
          data-testid="link-back-home"
          className="mt-6 inline-flex items-center font-mono text-xs border border-border px-4 py-2 hover:bg-card hover:text-primary transition-colors"
        >
          QUAY LẠI TRANG CHỦ
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    deletePost.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Đã xóa bài viết", description: "Hệ thống đã cập nhật block." });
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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="mb-8 flex items-center justify-between">
        <Link 
          href="/" 
          data-testid="link-back"
          className="font-mono text-xs inline-flex items-center px-3 py-1.5 border border-transparent hover:border-border hover:bg-card transition-colors text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> QUAY LẠI
        </Link>
        <div className="flex gap-2">
          <Link 
            href={`/posts/${id}/edit`} 
            data-testid="link-edit"
            className="font-mono text-xs border border-primary text-primary hover:bg-primary hover:text-primary-foreground inline-flex items-center px-3 py-1.5 transition-colors"
          >
            <Edit className="w-4 h-4 mr-2" /> SỬA
          </Link>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button data-testid="button-delete-post" variant="outline" className="font-mono text-xs border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground h-[30px] px-3 py-1.5 rounded-none">
                <Trash2 className="w-4 h-4 mr-2" /> XÓA
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="border-destructive bg-background rounded-none">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-mono text-destructive flex items-center gap-2 uppercase tracking-tight">
                  <Terminal className="w-5 h-5" /> XÁC NHẬN XÓA?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground font-sans">
                  Hành động này không thể hoàn tác. Dữ liệu sẽ bị xóa vĩnh viễn khỏi blockchain log.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="font-mono rounded-none border-border hover:bg-card hover:text-foreground">HỦY BỎ</AlertDialogCancel>
                <AlertDialogAction 
                  data-testid="button-confirm-delete"
                  onClick={handleDelete} 
                  className="bg-destructive text-destructive-foreground font-mono hover:bg-destructive/90 rounded-none"
                >
                  CHẤP NHẬN
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-muted-foreground mb-6">
          <span className="flex items-center gap-1.5 text-primary border border-primary/30 px-2 py-1 bg-primary/5">
            <Tag className="w-3.5 h-3.5" />
            {post.category?.toUpperCase() || 'UNCATEGORIZED'}
          </span>
          <span className="flex items-center gap-1.5 border border-border px-2 py-1 bg-card">
            <Calendar className="w-3.5 h-3.5" />
            {format(new Date(post.publishedAt), 'dd.MM.yyyy HH:mm')}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight selection:bg-primary selection:text-primary-foreground">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-xl text-muted-foreground font-medium border-l-2 border-primary pl-4 py-1 mb-8 italic">
            {post.excerpt}
          </p>
        )}
      </header>

      {post.coverImageUrl && (
        <div className="mb-12 border border-border p-1 bg-card">
          <img 
            src={post.coverImageUrl} 
            alt={post.title} 
            className="w-full h-auto object-cover max-h-[500px] grayscale-[10%]"
          />
        </div>
      )}

      <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none prose-pre:bg-card prose-pre:border prose-pre:border-border font-sans leading-relaxed text-lg prose-img:border prose-img:border-border prose-img:p-1 prose-img:bg-card">
        {post.content.split('\n').map((paragraph, index) => (
          paragraph.trim() ? <p key={index}>{paragraph}</p> : <br key={index} />
        ))}
      </div>
      
      <div className="mt-16 pt-8 border-t border-dashed border-border flex items-center justify-between text-muted-foreground font-mono text-sm bg-card/30 p-4">
        <span className="flex items-center gap-2"><Terminal className="w-4 h-4"/> EOF</span>
        <span className="opacity-50">BLOCK_ID: {post.id.toString().padStart(8, '0')}</span>
      </div>
    </motion.article>
  );
}
