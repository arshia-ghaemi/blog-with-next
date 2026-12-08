import Link from "next/link";

export default function CategoryChips({ posts, active }) {
  const map = new Map();
  posts.forEach((p) => map.set(p.category.slug, p.category.title));
  const categories = [...map].map(([slug, title]) => ({ slug, title }));

  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/"
        scroll={false}
        className={`btn !px-4 !py-1.5 text-sm ${!active ? "btn--primary" : "btn--outline"}`}
      >
        All
      </Link>
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/?category=${c.slug}`}
          scroll={false}
          className={`btn !px-4 !py-1.5 text-sm ${
            active === c.slug ? "btn--primary" : "btn--outline"
          }`}
        >
          {c.title}
        </Link>
      ))}
    </div>
  );
}