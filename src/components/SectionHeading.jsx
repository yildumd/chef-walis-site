export default function SectionHeading({ kicker, title, id }) {
  return (
    <div id={id} className="mb-10 scroll-mt-24">
      {kicker && <p className="text-ember text-sm tracking-wide mb-2">{kicker}</p>}
      <h2 className="font-display text-3xl md:text-4xl text-char">{title}</h2>
      <div className="w-16 h-px bg-taupe/40 mt-5" />
    </div>
  );
}
