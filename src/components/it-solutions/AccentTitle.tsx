/** Keep the serif emphasis within a single editable heading. */
export default function AccentTitle({ title, accent, className }: {
  title: string;
  accent: string;
  className: string;
}) {
  const start = title.indexOf(accent);
  if (start < 0) return title;
  return <>{title.slice(0, start)}<span className={className}>{accent}</span>{title.slice(start + accent.length)}</>;
}
