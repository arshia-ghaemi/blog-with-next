export default function HomeSkeleton() {
  return (
    <div className="animate-pulse space-y-12">
      <div className="h-96 rounded-2xl bg-secondary-200" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-72 rounded-xl bg-secondary-200" />
        ))}
      </div>
    </div>
  );
}