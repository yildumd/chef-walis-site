import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[560px] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1600&auto=format&fit=crop"
          alt="Chef Walis plating a dish"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char/90 via-char/30 to-char/10" />
        <div className="relative max-w-6xl mx-auto px-6 pb-16 w-full">
          <p className="text-ember text-sm tracking-wide mb-4">
            Chef · Mixologist · Educator
          </p>
          <h1 className="font-display text-parchment text-5xl md:text-7xl leading-[1.05] max-w-2xl">
            Food is memory, made edible.
          </h1>
          <p className="text-parchment/80 mt-6 max-w-md text-lg">
            Chef Walis brings craft, culture, and flavor to every plate and
            every event — from intimate dinners to full-scale catering.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/booking"
              className="bg-ember text-parchment px-7 py-3 text-sm tracking-wide hover:bg-ember-dark transition-colors"
            >
              Book an Event
            </Link>
            <Link
              to="/portfolio"
              className="border border-parchment/50 text-parchment px-7 py-3 text-sm tracking-wide hover:border-parchment transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <img
          src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1200&auto=format&fit=crop"
          alt="Chef Walis at work in the kitchen"
          className="w-full h-[480px] object-cover"
        />
        <div>
          <SectionHeading kicker="About Me" title="A career built on flavor and hospitality" />
          <p className="text-char/80 leading-relaxed mb-4">
            With years of hands-on experience across kitchens, culinary
            education, and event hospitality, Chef Walis has built a
            reputation for turning technical skill into genuine, memorable
            experiences — whether teaching a class, running a catering
            service, or curating a cocktail menu.
          </p>
          <Link to="/about" className="text-ember text-sm tracking-wide border-b border-ember pb-1">
            Read the full story →
          </Link>
        </div>
      </section>

      {/* Portfolio highlights */}
      <section className="bg-char text-parchment py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading
            kicker="Portfolio"
            title="Recipes, training, gallery & more"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Recipes",
                desc: "Signature dishes and techniques, documented and shared.",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Trainings & Education",
                desc: "Culinary and mixology training programs and workshops.",
                img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Gallery",
                desc: "Moments from events, kitchens, and collaborations.",
                img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={`/portfolio#${item.title.toLowerCase().split(" ")[0]}`}
                className="group block"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="font-display text-xl mt-4">{item.title}</p>
                <p className="text-parchment/70 text-sm mt-1">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services teaser */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <SectionHeading kicker="Services" title="Catering, mixology & event food" />
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-px bg-char/10">
          {[
            "Catering Services",
            "Mixology / Barista",
            "On-the-Spot Small Chops",
            "After-Party Chops",
          ].map((s) => (
            <div key={s} className="bg-parchment p-6">
              <p className="font-display text-lg">{s}</p>
            </div>
          ))}
        </div>
        <Link
          to="/services"
          className="inline-block mt-8 text-ember text-sm tracking-wide border-b border-ember pb-1"
        >
          Explore all services →
        </Link>
      </section>

      {/* CTA */}
      <section className="bg-sage text-parchment py-20 text-center px-6">
        <h2 className="font-display text-3xl md:text-4xl max-w-xl mx-auto">
          Planning an event? Let's talk food.
        </h2>
        <Link
          to="/booking"
          className="inline-block mt-8 bg-parchment text-char px-8 py-3 text-sm tracking-wide hover:bg-char hover:text-parchment transition-colors"
        >
          Book Chef Walis
        </Link>
      </section>
    </div>
  );
}
