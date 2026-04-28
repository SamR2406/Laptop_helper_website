export default function Badge({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center rounded-md bg-ink px-2 py-1 text-xs font-semibold text-white ${className}`}>
      {children}
    </span>
  );
}
