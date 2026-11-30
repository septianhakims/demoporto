export function SectionHead({ index, label }: { index: string; label: string }) {
  return (
    <div className="section-head">
      <span className="rule" />
      <span className="label">({index})</span>
      <span className="label">{label}</span>
    </div>
  );
}
