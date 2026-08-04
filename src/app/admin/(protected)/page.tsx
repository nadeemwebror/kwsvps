import Link from "next/link";
import { PostStatus, PostType } from "@prisma/client";
import { Pencil, Plus, Trash2, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deletePost } from "@/app/admin/actions";
import Pagination from "@/components/ui/Pagination";

export const dynamic = "force-dynamic";

const ADMIN_PAGE_SIZE = 15;

function StatusBadge({ status }: { status: PostStatus }) {
  const published = status === PostStatus.PUBLISHED;
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
        published ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
      }`}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const requested = Number((await searchParams).page);
  const total = await prisma.post.count();
  const totalPages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  const page = Math.min(
    Math.max(1, Number.isFinite(requested) ? Math.floor(requested) : 1),
    totalPages,
  );
  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
    include: { category: true },
    skip: (page - 1) * ADMIN_PAGE_SIZE,
    take: ADMIN_PAGE_SIZE,
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold text-charcoal">Posts</h1>
          <p className="text-warm-gray text-sm mt-1">{total} total</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-maroon-dark transition-colors"
        >
          <Plus size={18} /> New Post
        </Link>
      </div>

      {/* Five columns cannot fit a phone; scrolling the table sideways keeps
          every column at a readable width instead of clipping the Actions
          column, which is where edit and delete live. */}
      <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
        {posts.length === 0 ? (
          <p className="text-warm-gray text-center py-16">
            No posts yet. Create your first one.
          </p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-light-gray text-warm-gray uppercase text-xs">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {posts.map((post) => {
                const base = "/news";
                return (
                  <tr key={post.id} className="hover:bg-light-gray/50">
                    <td className="px-5 py-4 font-medium text-charcoal max-w-xs truncate">
                      {post.title}
                    </td>
                    <td className="px-5 py-4 text-warm-gray">
                      {post.type === PostType.NEWS ? "News" : "Blog"}
                    </td>
                    <td className="px-5 py-4 text-warm-gray">
                      {post.category?.name ?? "—"}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={post.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-3">
                        {post.status === PostStatus.PUBLISHED && (
                          <a
                            href={`${base}/${post.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-warm-gray hover:text-maroon"
                            title="View"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="text-warm-gray hover:text-maroon"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </Link>
                        <form action={deletePost.bind(null, post.id)}>
                          <button
                            type="submit"
                            className="text-warm-gray hover:text-red-600"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} basePath="/admin" />
    </div>
  );
}
