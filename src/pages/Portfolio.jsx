import SectionHeading from "../components/SectionHeading";

const recipes = [
  { name: "Jollof Reimagined", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop" },
  { name: "Suya-Spiced Skewers", img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=600&auto=format&fit=crop" },
  { name: "Signature Cocktail Pairing", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop" },
  { name: "Small Chops Platter", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=600&auto=format&fit=crop" },
];

const gallery = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1547573854-74d2a71d0826?q=80&w=700&auto=format&fit=crop",
];

const testimonials = [
  { quote: "Chef Walis turned our corporate dinner into an experience guests still talk about.", author: "Event Client" },
  { quote: "Her training program gave our staff real, usable skills — not just theory.", author: "Culinary Partner" },
];

export default function Portfolio() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="text-ember text-sm tracking-wide mb-3">Portfolio</p>
      <h1 className="font-display text-5xl mb-16">The Work</h1>

      <section className="py-6">
        <SectionHeading id="recipes" title="Recipes" />
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {recipes.map((r) => (
            <div key={r.name}>
              <img src={r.img} alt={r.name} className="w-full h-48 object-cover" />
              <p className="mt-3 text-sm">{r.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <SectionHeading id="events" title="Events & Activities" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          [List or grid of past events, pop-ups, tastings, and activities
          Chef Walis has led or participated in — with dates and short
          descriptions.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="media-kit" title="Media Kit" />
        <p className="text-char/80 leading-relaxed max-w-2xl mb-6">
          Press photos, bio, and brand assets available for media and
          collaboration use.
        </p>
        <a href="#" className="text-ember text-sm tracking-wide border-b border-ember pb-1">
          Download Media Kit (PDF) →
        </a>
      </section>

      <section className="py-20">
        <SectionHeading id="trainings" title="Trainings & Education" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          [Overview of culinary and mixology training programs, workshops,
          and courses taught — including any partner institutions such as
          culinary schools.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="gallery" title="Gallery" />
        <div className="grid sm:grid-cols-3 gap-4">
          {gallery.map((src, i) => (
            <img key={i} src={src} alt="" className="w-full h-56 object-cover" />
          ))}
        </div>
      </section>

      <section className="py-20">
        <SectionHeading id="collaborations" title="Collaborations" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          Principal trainer at Golbees Catering School, and founder of the
          CHEFWALIS community — a platform exploring pastry, bakery,
          cookery, and mixology. [Additional brand and venue collaborations
          to be added.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="speaking" title="Speaking Engagements" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          [Panels, talks, and features — conferences, podcasts, or media
          appearances.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="career" title="Career / Professional Engagements" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          Certified Hospitality Industry Master Trainer (Institute for
          Tourism Professionals of Nigeria) and Food Safety Master (London
          Professional Training Center). Alum of Y Combinator's Startup
          School and the Next Economy program; 1st runner-up, Startup Grind
          Pitch Battle. [Full career timeline to be added.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="consultancy" title="Consultancy" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          Available for menu development, kitchen setup, and F&B consulting
          for restaurants, hotels, and event businesses.
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="testimonials" title="Testimonials" />
        <div className="grid sm:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <blockquote key={i} className="border-l-2 border-ember pl-6">
              <p className="text-char/80 italic leading-relaxed">"{t.quote}"</p>
              <cite className="block mt-3 text-sm text-char/60 not-italic">— {t.author}</cite>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
