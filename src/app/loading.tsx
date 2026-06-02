export default function Loading() {
  return (
    <main className="p-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-44 animate-pulse rounded-3xl border border-zinc-800 bg-zinc-900"
          />
        ))}
      </div>
    </main>
  );
}