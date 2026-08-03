"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import slugify from "slugify";
import { Loader2, UploadCloud, X } from "lucide-react";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { createPost, updatePost, type PostInput } from "@/app/admin/actions";

export interface PostFormInitial {
  id?: string;
  title: string;
  slug: string;
  type: "NEWS" | "BLOG" | "EVENT";
  status: "DRAFT" | "PUBLISHED";
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  publishedAt: string; // datetime-local value or ""
  /** datetime-local value or "" — required for EVENT posts */
  eventDate: string;
}

interface PostFormProps {
  mode: "create" | "edit";
  categories: { id: string; name: string }[];
  initial: PostFormInitial;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-maroon/40";
const labelClass = "block text-sm font-medium text-charcoal mb-1.5";

export default function PostForm({ mode, categories, initial }: PostFormProps) {
  const [form, setForm] = useState<PostFormInitial>(initial);
  const [slugEdited, setSlugEdited] = useState(mode === "edit");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState<"cover" | "og" | null>(null);

  function set<K extends keyof PostFormInitial>(key: K, value: PostFormInitial[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function onTitleChange(title: string) {
    setForm((f) => ({
      ...f,
      title,
      slug: slugEdited ? f.slug : slugify(title, { lower: true, strict: true }),
    }));
  }

  async function uploadField(file: File, field: "coverImage" | "ogImage") {
    setUploading(field === "coverImage" ? "cover" : "og");
    const data = new FormData();
    data.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: data });
    setUploading(null);
    if (!res.ok) {
      const { error } = await res.json().catch(() => ({ error: "Upload failed" }));
      setError(error || "Upload failed");
      return;
    }
    const { url } = await res.json();
    set(field, url);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const payload: PostInput = {
      title: form.title,
      slug: form.slug,
      type: form.type,
      status: form.status,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      categoryId: form.categoryId,
      tags: form.tags,
      metaTitle: form.metaTitle,
      metaDescription: form.metaDescription,
      ogImage: form.ogImage,
      publishedAt: form.publishedAt || undefined,
      eventDate: form.eventDate || undefined,
    };

    startTransition(async () => {
      const res =
        mode === "create"
          ? await createPost(payload)
          : await updatePost(initial.id!, payload);
      // On success the action redirects; we only reach here on error.
      if (res && !res.ok) setError(res.error ?? "Something went wrong");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
      {/* Main column */}
      <div className="lg:col-span-2 space-y-6">
        <div>
          <label className={labelClass}>Title</label>
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => onTitleChange(e.target.value)}
            required
            placeholder="Post title"
          />
        </div>

        <div>
          <label className={labelClass}>Slug</label>
          <input
            className={inputClass}
            value={form.slug}
            onChange={(e) => {
              setSlugEdited(true);
              set("slug", e.target.value);
            }}
            placeholder="url-friendly-slug"
          />
        </div>

        <div>
          <label className={labelClass}>Excerpt</label>
          <textarea
            className={inputClass}
            rows={2}
            value={form.excerpt}
            onChange={(e) => set("excerpt", e.target.value)}
            placeholder="Short summary shown in listings and search results"
          />
        </div>

        <div>
          <label className={labelClass}>Content</label>
          <RichTextEditor value={form.content} onChange={(html) => set("content", html)} />
        </div>

        {/* SEO */}
        <fieldset className="border border-gray-200 rounded-xl p-5 space-y-4">
          <legend className="px-2 text-sm font-semibold text-warm-gray">SEO</legend>
          <div>
            <label className={labelClass}>Meta title</label>
            <input
              className={inputClass}
              value={form.metaTitle}
              onChange={(e) => set("metaTitle", e.target.value)}
              placeholder="Defaults to the post title"
            />
          </div>
          <div>
            <label className={labelClass}>Meta description</label>
            <textarea
              className={inputClass}
              rows={2}
              value={form.metaDescription}
              onChange={(e) => set("metaDescription", e.target.value)}
              placeholder="Defaults to the excerpt"
            />
          </div>
          <ImageField
            label="Social share image (OG)"
            value={form.ogImage}
            uploading={uploading === "og"}
            onUpload={(f) => uploadField(f, "ogImage")}
            onClear={() => set("ogImage", "")}
          />
        </fieldset>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          {error && <p className="text-sm text-maroon">{error}</p>}

          <div>
            <label className={labelClass}>Status</label>
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) => set("status", e.target.value as PostFormInitial["status"])}
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Type</label>
            <select
              className={inputClass}
              value={form.type}
              onChange={(e) => set("type", e.target.value as PostFormInitial["type"])}
            >
              <option value="BLOG">Blog</option>
              <option value="NEWS">News</option>
              <option value="EVENT">Event</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <select
              className={inputClass}
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
            >
              <option value="">— None —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-warm-gray">
              Decides which wing page this shows on. “All School” appears on
              every wing.
            </p>
          </div>

          <div>
            <label className={labelClass}>Publish date</label>
            <input
              type="datetime-local"
              className={inputClass}
              value={form.publishedAt}
              onChange={(e) => set("publishedAt", e.target.value)}
            />
          </div>

          {form.type === "EVENT" && (
            <div>
              <label className={labelClass}>
                Event date <span className="text-maroon">*</span>
              </label>
              <input
                type="datetime-local"
                className={inputClass}
                value={form.eventDate}
                onChange={(e) => set("eventDate", e.target.value)}
                required
              />
              <p className="mt-1.5 text-xs text-warm-gray">
                When the event takes place. Upcoming Events sorts on this and
                drops the event once the date has passed.
              </p>
            </div>
          )}

          <div>
            <label className={labelClass}>Tags (comma separated)</label>
            <input
              className={inputClass}
              value={form.tags.join(", ")}
              onChange={(e) =>
                set(
                  "tags",
                  e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                )
              }
              placeholder="education, cbse"
            />
          </div>

          <button
            type="submit"
            disabled={pending || uploading !== null}
            className="w-full bg-maroon text-white font-semibold py-3 rounded-xl hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {pending && <Loader2 className="animate-spin" size={18} />}
            {mode === "create" ? "Create Post" : "Save Changes"}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <ImageField
            label="Cover image"
            value={form.coverImage}
            uploading={uploading === "cover"}
            onUpload={(f) => uploadField(f, "coverImage")}
            onClear={() => set("coverImage", "")}
          />
        </div>
      </div>
    </form>
  );
}

function ImageField({
  label,
  value,
  uploading,
  onUpload,
  onClear,
}: {
  label: string;
  value: string;
  uploading: boolean;
  onUpload: (file: File) => void;
  onClear: () => void;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {value ? (
        <div className="relative rounded-xl overflow-hidden border border-gray-200">
          <Image
            src={value}
            alt={label}
            width={400}
            height={225}
            className="w-full h-40 object-cover"
          />
          <button
            type="button"
            onClick={onClear}
            className="absolute top-2 right-2 bg-white/90 rounded-full p-1.5 hover:bg-white shadow"
            title="Remove"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl h-40 cursor-pointer hover:border-maroon/40 text-warm-gray">
          {uploading ? (
            <Loader2 className="animate-spin" size={22} />
          ) : (
            <>
              <UploadCloud size={22} />
              <span className="text-sm">Click to upload</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) onUpload(file);
            }}
          />
        </label>
      )}
    </div>
  );
}
