import SectionHeading from "../components/SectionHeading";

const recipes = [
  { name: "Plated Caramel Dessert", img: "/photos/plated-caramel-dessert.jpg" },
  { name: "Powdered Sugar Plating", img: "/photos/plating-dusting-dessert.jpg" },
  { name: "Sauce Plating Detail", img: "/photos/plating-sauce-drip.jpg" },
  { name: "Fried Dough Balls, Raspberry Coulis", img: "/photos/plated-dough-balls.jpg" },
];

const gallery = [
  "/photos/portrait-arms-crossed.jpg",
  "/photos/event-frying-chops.jpg",
  "/photos/studio-cookbook.jpg",
  "/photos/training-chopping-garlic.jpg",
  "/photos/training-group-stove.jpg",
  "/photos/plating-dusting-dessert.jpg",
];

const trainingPhotos = [
  { img: "/photos/training-rolling-dough.jpg", caption: "Rolling out dough at Golbees" },
  { img: "/photos/training-group-dough.jpg", caption: "Hands-on dough training" },
  { img: "/photos/training-chopping-garlic.jpg", caption: "Knife skills — trainees Tee and Happy" },
  { img: "/photos/training-group-stirring.jpg", caption: "Trainee Faith at the stove" },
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
        <p className="text-char/50 text-sm mt-6">
          [More recipes and write-ups to be added.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="events" title="Events & Activities" />
        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <img
            src="/photos/event-frying-chops.jpg"
            alt="Live small chops station at an event"
            className="w-full h-72 object-cover"
          />
          <img
            src="/photos/event-group-festival.jpg"
            alt="Chef Walis at a food festival"
            className="w-full h-72 object-cover"
          />
        </div>
        <p className="text-char/80 leading-relaxed max-w-2xl">
          [Full list of past events, pop-ups, tastings, and activities to be
          added, with dates and short descriptions.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="media-kit" title="Media Kit" />
        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <img
            src="/photos/editorial-red-dress.jpg"
            alt="Chef Walis editorial portrait"
            className="w-full h-[420px] object-cover object-top"
          />
          <img
            src="/photos/editorial-closeup.jpg"
            alt="Chef Walis close-up portrait"
            className="w-full h-[420px] object-cover object-top"
          />
        </div>
        <p className="text-char/80 leading-relaxed max-w-2xl mb-6">
          Press photos, bio, and brand assets available for media and
          collaboration use.
        </p>
        <a href="#" className="text-ember text-sm tracking-wide border-b border-ember pb-1">
          Download Media Kit (PDF) →
        </a>
        <p className="text-char/50 text-sm mt-4">[Media kit PDF to be added.]</p>
      </section>

      <section className="py-20">
        <SectionHeading id="trainings" title="Trainings & Education" />
        <p className="text-char/80 leading-relaxed max-w-2xl mb-8">
          As principal trainer at Golbees Catering School, Chef Walis
          mentors and trains aspiring culinary professionals. [Overview of
          specific training programs, workshops, and courses taught to be
          added.]
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trainingPhotos.map((p) => (
            <div key={p.img}>
              <img src={p.img} alt={p.caption} className="w-full h-48 object-cover" />
              <p className="text-char/60 text-sm mt-2">{p.caption}</p>
            </div>
          ))}
        </div>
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
        <img
          src="/photos/event-group-festival.jpg"
          alt="Chef Walis with Chef Elvis at the Jos Food Festival"
          className="w-full h-96 object-cover mb-6"
        />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          Principal trainer at Golbees Catering School, and founder of the
          CHEFWALIS community — a platform exploring pastry, bakery,
          cookery, and mixology. Pictured with Chef Elvis at the Jos Food
          Festival. [Additional brand and venue collaborations to be
          added.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="speaking" title="Speaking Engagements" />
        <p className="text-char/80 leading-relaxed max-w-2xl">
          [Panels, talks, and features — conferences, podcasts, or media
          appearances to be added.]
        </p>
      </section>

      <section className="py-20">
        <SectionHeading id="career" title="Career / Professional Engagements" />
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <img
            src="/photos/studio-cookbook.jpg"
            alt="Chef Walis"
            className="w-full h-[380px] object-cover object-top"
          />
          <p className="text-char/80 leading-relaxed">
            Certified Hospitality Industry Master Trainer (Institute for
            Tourism Professionals of Nigeria) and Food Safety Master
            (London Professional Training Center). Alum of Y Combinator's
            Startup School and the Next Economy program; 1st runner-up,
            Startup Grind Pitch Battle. [Full career timeline to be added.]
          </p>
        </div>
      </section>

      <section className="py-20">
        <SectionHeading id="consultancy" title="Consultancy" />
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <img
            src="/photos/portrait-sifting.jpg"
            alt="Chef Walis at work"
            className="w-full h-[380px] object-cover object-top"
          />
          <p className="text-char/80 leading-relaxed">
            Available for menu development, kitchen setup, and F&B
            consulting for restaurants, hotels, and event businesses.
          </p>
        </div>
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
        <p className="text-char/50 text-sm mt-6">
          [Placeholder quotes — swap for real client/partner testimonials.]
        </p>
      </section>
    </div>
  );
}
