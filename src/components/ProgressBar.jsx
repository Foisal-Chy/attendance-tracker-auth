export default function ProgressBar({ value, danger = false }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
      <div
        className={`h-full rounded-full transition-all ${danger ? "bg-red-500" : "bg-green-600"}`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
