export default function PriceTable({ title, rows, note, dark }) {
  const border = dark ? "border-parchment/15" : "border-char/15";
  const label = dark ? "text-parchment/90" : "text-char/90";
  const sub = dark ? "text-parchment/50" : "text-char/50";
  const price = dark ? "text-ember" : "text-ember-dark";

  return (
    <div className="mt-8">
      {title && (
        <p className={`text-sm tracking-wide mb-3 ${dark ? "text-parchment/60" : "text-char/60"}`}>
          {title}
        </p>
      )}
      <div className={`border-t ${border}`}>
        {rows.map((r, i) => (
          <div
            key={i}
            className={`flex items-start justify-between gap-6 py-3 border-b ${border}`}
          >
            <div>
              <p className={`text-sm ${label}`}>{r.label}</p>
              {r.sub && <p className={`text-xs mt-0.5 ${sub}`}>{r.sub}</p>}
            </div>
            <p className={`text-sm font-medium whitespace-nowrap ${price}`}>
              {typeof r.price === "number" ? `\u20A6${r.price.toLocaleString()}` : r.price}
            </p>
          </div>
        ))}
      </div>
      {note && <p className={`text-xs mt-3 ${dark ? "text-parchment/40" : "text-char/40"}`}>{note}</p>}
    </div>
  );
}
