import { Suspense } from "react";
import HomePosts from "@/components/HomePosts";
import HomeSkeleton from "@/components/HomeSkeleton";

export default function Home({ searchParams }) {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-8">
      <Suspense fallback={<HomeSkeleton />}>
        <HomePosts searchParams={searchParams} />
      </Suspense>
    </main>
  );
}