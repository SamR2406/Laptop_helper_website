export default function MatchScore({ value }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">{value}% match</span>
        <span className="font-light text-gray-400">recommended</span>
      </div>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-sm bg-gray-100">
        <div className="h-full rounded-sm bg-accent" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
