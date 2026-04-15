const SkeletonCard = () => (
  <div className="rounded-lg border bg-card p-4 animate-pulse">
    <div className="h-40 rounded-md bg-muted mb-4" />
    <div className="h-4 w-3/4 rounded bg-muted mb-2" />
    <div className="h-3 w-1/2 rounded bg-muted" />
  </div>
);

export default SkeletonCard;
