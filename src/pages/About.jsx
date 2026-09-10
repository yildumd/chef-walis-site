export default function About() {
  return (
    <div>
      <section className="relative h-[50vh] min-h-[360px] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1600&auto=format&fit=crop"
          alt="Chef Walis portrait"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char/90 to-char/10" />
        <div className="relative max-w-6xl mx-auto px-6 pb-14">
          <p className="text-ember text-sm tracking-wide mb-3">About Me</p>
          <h1 className="font-display text-parchment text-5xl">The Story So Far</h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-char/80 leading-relaxed text-lg mb-6">
          [Chef Walis's full biography goes here — background, culinary
          training, career milestones, and the philosophy behind the food.
          .]
        </p>
        <p className="text-char/80 leading-relaxed text-lg mb-6">
          [A second paragraph can cover her mixology and beverage work,
          teaching experience, and any notable collaborations or
          recognitions.]
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mt-14 pt-14 border-t border-char/10">
          <div>
            <p className="font-display text-4xl text-ember">10+</p>
            <p className="text-char/70 text-sm mt-1">Years in hospitality</p>
          </div>
          <div>
            <p className="font-display text-4xl text-ember">50+</p>
            <p className="text-char/70 text-sm mt-1">Events catered</p>
          </div>
          <div>
            <p className="font-display text-4xl text-ember">100+</p>
            <p className="text-char/70 text-sm mt-1">Students trained</p>
          </div>
        </div>
      </section>
    </div>
  );
}
