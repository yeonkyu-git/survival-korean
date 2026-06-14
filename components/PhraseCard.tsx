export default function PhraseCard({
  korean,
  romanization,
  meaning,
  note,
}: {
  korean: string;
  romanization: string;
  meaning: string;
  note?: string;
}) {
  return (
    <div className="not-prose my-4 rounded-2xl border border-brand-light bg-brand-light/40 p-5">
      <p className="text-2xl font-bold text-ink">{korean}</p>
      <p className="mt-1 text-sm italic text-ink-faint">{romanization}</p>
      <p className="mt-2 font-semibold text-brand-dark">{meaning}</p>
      {note && <p className="mt-2 text-sm text-ink-muted">{note}</p>}
    </div>
  );
}
