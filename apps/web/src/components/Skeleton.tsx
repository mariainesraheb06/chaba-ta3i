// apps/web/src/components/Skeleton.tsx
interface SkeletonProps {
  className?: string;
}

function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-linear-to-r from-petal-100 to-petal-200 rounded-lg ${className}`}
    />
  );
}

export default Skeleton;