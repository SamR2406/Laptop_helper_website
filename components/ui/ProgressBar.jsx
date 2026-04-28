export default function ProgressBar({ value }) {
  return (
    <div className="h-px w-full overflow-hidden bg-gray-200" aria-hidden="true">
      <div
        className="h-full bg-ink transition-all duration-300"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
