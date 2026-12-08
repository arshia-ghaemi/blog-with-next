import Image from "next/image";
import Link from "next/link";
import PostMeta from "./PostMeta";

export default function BlogCard({ posts }) {
  console.log(posts);
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <article
          key={p._id}
          className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-lg"
        >
          <Link href={`/blogs/${p.slug}`} className="relative block h-48 overflow-hidden">
            <Image
              src={p.coverImageUrl}
              alt={p.title}
              unoptimized 
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="flex flex-1 flex-col gap-y-3 p-4">
            <Link
             href={`/?category=${p.category.slug}`}
              className="badge badge--primary w-fit hover:bg-primary-200"
            >
              {p.category.title}
            </Link>

            <Link href={`/blogs/${p.slug}`} className="space-y-2">
              <h3 className="line-clamp-2 font-bold text-secondary-900">{p.title}</h3>
              <p className="line-clamp-2 text-sm text-secondary-600">{p.briefText}</p>
            </Link>

            <div className="mt-auto border-t border-border pt-3">
              <PostMeta post={p} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}