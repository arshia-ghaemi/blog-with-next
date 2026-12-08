import Image from "next/image";
import Link from "next/link";
import BlogCard from "./BlogCard";
import CategoryChips from "./CategoryChips";
import PostMeta from "./PostMeta";

export default async function HomePosts({ searchParams }) {
  const { category } = await searchParams;

  const res = await fetch(`${process.env.NEXT_BASE_URL}/post/list`);

  if (!res.ok) {
    return <p className="text-danger">Failed to load posts.</p>;
  }

  const {
    data: { posts },
  } = await res.json();

  if (!posts?.length) {
    return <p className="text-secondary-600">No posts published yet.</p>;
  }

  const filtered = category
    ? posts.filter((p) => p.category.slug === category)
    : posts;

  // hero only on the unfiltered home view
  const hero = category ? null : filtered[0];
  const list = category ? filtered : filtered.slice(1);

  return (
    <>
      {hero && (
        <section className="relative flex h-[26rem] items-end overflow-hidden rounded-2xl">
          <Image
            src={hero.coverImageUrl}
            alt={hero.title}
            fill
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          <div className="relative m-4 max-w-lg space-y-3 rounded-xl bg-surface p-5 shadow-xl md:m-6">
            <Link
              href={`/?category=${hero.category.slug}`}
              className="badge badge--primary hover:bg-primary-200"
            >
              {hero.category.title}
            </Link>
            <Link href={`/blogs/${hero.slug}`} className="block space-y-2">
              <h1 className="text-2xl font-bold text-secondary-900">{hero.title}</h1>
              <p className="text-sm text-secondary-600">{hero.briefText}</p>
            </Link>
            <PostMeta post={hero} />
          </div>
        </section>
      )}

      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-secondary-900">
            {category ? `Category: ${filtered[0]?.category.title ?? category}` : "Latest Posts"}
          </h2>
          <CategoryChips posts={posts} active={category} />
        </div>

        {list.length ? (
          <BlogCard posts={list} />
        ) : (
          <p className="py-10 text-center text-secondary-600">
            No posts in this category yet.
          </p>
        )}
      </section>
    </>
  );
}