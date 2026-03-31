import { useEffect } from "react";
import { useRoute, useLocation, Link } from "wouter";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreatePost, useUpdatePost, useGetPost, getGetPostQueryKey, getListPostsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ArrowLeft, Save } from "lucide-react";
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
import { RichTextEditor } from "@/components/rich-text-editor";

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
          toast({ title: "Thành công", description: "Đã đăng bài viết mới." });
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
    return <div className="p-12 text-center text-muted-foreground animate-pulse">Đang tải dữ liệu...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto"
    >
      <div className="mb-8 pb-6 border-b border-border flex items-center justify-between">
        <div>
          <Link
            href={isEdit ? `/posts/${id}` : "/"}
            data-testid="link-back"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-3"
          >
            <ArrowLeft className="w-4 h-4" /> Hủy và quay lại
          </Link>
          <h1 className="font-heading font-bold text-3xl uppercase tracking-wide">
            {isEdit ? "Chỉnh sửa bài viết" : "Viết bài mới"}
          </h1>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Tiêu đề *
                </FormLabel>
                <FormControl>
                  <Input
                    data-testid="input-title"
                    placeholder="Nhập tiêu đề bài viết..."
                    className="font-heading font-semibold text-xl bg-white border-border focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 h-12"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Thể loại
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-category" className="bg-white border-border focus:ring-1 focus:ring-primary h-11">
                        <SelectValue placeholder="Chọn thể loại..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white border-border rounded-none">
                      {CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat} className="focus:bg-accent focus:text-primary">
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-xs text-destructive" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="coverImageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    URL ảnh bìa
                  </FormLabel>
                  <FormControl>
                    <Input
                      data-testid="input-cover"
                      placeholder="https://..."
                      className="text-sm bg-white border-border focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 h-11"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-destructive" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="excerpt"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Tóm tắt
                </FormLabel>
                <FormControl>
                  <Textarea
                    data-testid="input-excerpt"
                    placeholder="Tóm tắt ngắn gọn nội dung bài viết..."
                    className="resize-none bg-white border-border h-24 focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block">
              Nội dung chính *
            </label>
            <Controller
              control={form.control}
              name="content"
              render={({ field, fieldState }) => (
                <>
                  <RichTextEditor
                    data-testid="input-content"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Bắt đầu viết nội dung bài viết..."
                  />
                  {fieldState.error && (
                    <p className="text-xs text-destructive mt-1">{fieldState.error.message}</p>
                  )}
                </>
              )}
            />
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <Button
              data-testid="button-submit"
              type="submit"
              className="font-semibold px-8 h-11 bg-primary text-white hover:bg-primary/90 rounded-none uppercase tracking-wide"
              disabled={createPost.isPending || updatePost.isPending}
            >
              {createPost.isPending || updatePost.isPending ? "Đang lưu..." : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {isEdit ? "Cập nhật bài viết" : "Đăng bài"}
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </motion.div>
  );
}
