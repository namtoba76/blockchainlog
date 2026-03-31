import { useEffect } from "react";
import { useRoute, useLocation, Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreatePost, useUpdatePost, useGetPost, getGetPostQueryKey, getListPostsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ArrowLeft, Save, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORIES = ["DeFi", "NFT", "Bitcoin", "Ethereum", "Altcoin", "Phân tích", "Tin tức"];

const formSchema = z.object({
  title: z.string().min(1, "Tiêu đề không được để trống"),
  content: z.string().min(1, "Nội dung không được để trống"),
  excerpt: z.string().optional(),
  category: z.string().optional(),
  coverImageUrl: z.string().url("URL không hợp lệ").optional().or(z.literal("")),
});

type FormValues = z.infer<typeof formSchema>;

export default function PostForm() {
  const [matchEdit, editParams] = useRoute("/posts/:id/edit");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const isEdit = matchEdit;
  const id = isEdit && editParams?.id ? parseInt(editParams.id, 10) : 0;

  const { data: post, isLoading } = useGetPost(id, { 
    query: { enabled: isEdit && !!id, queryKey: getGetPostQueryKey(id) } 
  });

  const createPost = useCreatePost();
  const updatePost = useUpdatePost();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
      excerpt: "",
      category: "",
      coverImageUrl: "",
    },
  });

  useEffect(() => {
    if (isEdit && post) {
      form.reset({
        title: post.title,
        content: post.content,
        excerpt: post.excerpt || "",
        category: post.category || "",
        coverImageUrl: post.coverImageUrl || "",
      });
    }
  }, [isEdit, post, form]);

  const onSubmit = (data: FormValues) => {
    const payload = {
      ...data,
      excerpt: data.excerpt || null,
      category: data.category || null,
      coverImageUrl: data.coverImageUrl || null,
    };

    if (isEdit) {
      updatePost.mutate({ id, data: payload }, {
        onSuccess: () => {
          toast({ title: "Thành công", description: "Đã cập nhật bài viết." });
          queryClient.invalidateQueries({ queryKey: getGetPostQueryKey(id) });
          queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() });
          setLocation(`/posts/${id}`);
        },
        onError: () => {
          toast({ title: "Lỗi", description: "Không thể cập nhật bài viết.", variant: "destructive" });
        }
      });
    } else {
      createPost.mutate({ data: payload }, {
        onSuccess: (newPost) => {
          toast({ title: "Thành công", description: "Đã tạo bài viết mới vào block." });
          queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() });
          setLocation(`/posts/${newPost.id}`);
        },
        onError: () => {
          toast({ title: "Lỗi", description: "Không thể tạo bài viết.", variant: "destructive" });
        }
      });
    }
  };

  if (isEdit && isLoading) {
    return <div className="p-12 text-center font-mono text-primary animate-pulse">SYNCING DATA...</div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-8 flex items-center justify-between border-b border-border pb-6">
        <div>
          <Link 
            href={isEdit ? `/posts/${id}` : "/"} 
            data-testid="link-back"
            className="font-mono text-xs mb-4 inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> HỦY & QUAY LẠI
          </Link>
          <h1 className="text-3xl font-mono font-bold uppercase flex items-center gap-3 tracking-tighter mt-2">
            <Terminal className="text-primary w-8 h-8" />
            {isEdit ? "CHỈNH SỬA BÀI VIẾT" : "VIẾT BÀI MỚI"}
          </h1>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-card/50 p-6 sm:p-8 border border-border shadow-sm">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-mono text-primary uppercase text-xs font-bold tracking-wider">TIÊU ĐỀ</FormLabel>
                <FormControl>
                  <Input 
                    data-testid="input-title"
                    placeholder="Nhập tiêu đề bài viết..." 
                    className="font-sans text-lg bg-background border-border focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none h-12" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-mono text-xs text-destructive" />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-primary uppercase text-xs font-bold tracking-wider">THỂ LOẠI</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-category" className="bg-background border-border rounded-none focus:ring-1 focus:ring-primary h-12">
                        <SelectValue placeholder="Chọn thể loại..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-card border-border rounded-none">
                      {CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat} className="font-mono focus:bg-primary/20 focus:text-primary rounded-none">
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-mono text-xs text-destructive" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="coverImageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-primary uppercase text-xs font-bold tracking-wider">URL ẢNH BÌA</FormLabel>
                  <FormControl>
                    <Input 
                      data-testid="input-cover"
                      placeholder="https://..." 
                      className="font-mono text-sm bg-background border-border focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none h-12" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage className="font-mono text-xs text-destructive" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="excerpt"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-mono text-primary uppercase text-xs font-bold tracking-wider">ĐOẠN TRÍCH (EXCERPT)</FormLabel>
                <FormControl>
                  <Textarea 
                    data-testid="input-excerpt"
                    placeholder="Tóm tắt ngắn gọn nội dung..." 
                    className="resize-none bg-background border-border h-24 focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none font-sans" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-mono text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-mono text-primary uppercase text-xs font-bold tracking-wider">NỘI DUNG CHÍNH</FormLabel>
                <FormControl>
                  <Textarea 
                    data-testid="input-content"
                    placeholder="Nội dung chi tiết của bài viết..." 
                    className="min-h-[400px] font-sans text-base leading-relaxed bg-background border-border focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none p-4" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-mono text-xs text-destructive" />
              </FormItem>
            )}
          />

          <div className="pt-6 border-t border-border flex justify-end">
            <Button 
              data-testid="button-submit"
              type="submit" 
              className="font-mono font-bold px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all"
              disabled={createPost.isPending || updatePost.isPending}
            >
              {createPost.isPending || updatePost.isPending ? "ĐANG LƯU DATA..." : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  {isEdit ? "CẬP NHẬT BÀI VIẾT" : "ĐĂNG BÀI"}
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </motion.div>
  );
}
