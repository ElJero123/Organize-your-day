export default function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse bg-(--secondary-color)/10 rounded-lg ${className}`} />
  )
}