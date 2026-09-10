import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import PriceTable from "../components/PriceTable";
import {
  mocktailMenu,
  cocktailMenu,
  smallChopsTablePackage,
  smallChopsPerPerson,
} from "../data/pricing";

const services = [
  {
    id: "catering",
    title: "Catering Services",
    desc: "Full-service catering for weddings, corporate events, and private functions — custom menus built around your occasion and guest count.",
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "mixology",
    title: "Mixology / Barista",
    desc: "Signature cocktail and mocktail menus with live bar service — crafted and served on-site by Chef Walis's team.",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=900&auto=format&fit=crop",
    pricing: (dark) => (
      <>
        <PriceTable title="Mocktail Menu" rows={mocktailMenu} dark={dark} />
        <PriceTable title="Cocktail Menu" rows={cocktailMenu} dark={dark} />
      </>
    ),
  },
  {
    id: "small-chops",
    title: "On-the-Spot Small Chops",
    desc: "Freshly fried small chops made live at your event — spring rolls, samosas, puff-puff, and more, served hot.",
    img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=900&auto=format&fit=crop",
    pricing: (dark) => (
      <>
        <PriceTable
          title="Per Person"
          rows={smallChopsPerPerson}
          dark={dark}
        />
        <PriceTable
          title="Table Package — 10 Guests"
          rows={smallChopsTablePackage}
          dark={dark}
          note="Packages A and C, and packages B and D, list matching items at different prices in the source menu — worth confirming with Chef Walis which figure is current before this goes live."
        />
      </>
    ),
  },
  {
    id: "after-party",
    title: "After-Party Chops",
    desc: "Late-night bites for the after-party — packaged, portable, and built to keep the celebration going.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-4">
        <p className="text-ember text-sm tracking-wide mb-3">Services</p>
        <h1 className="font-display text-5xl">What Chef Walis Offers</h1>
      </section>

      {services.map((s, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            className={`scroll-mt-24 ${dark ? "bg-char text-parchment" : ""}`}
          >
            <div className="max-w-6xl mx-auto px-6 py-20">
              <div
                className={`grid md:grid-cols-2 gap-14 items-center ${
                  dark ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <img src={s.img} alt={s.title} className="w-full h-96 object-cover" />
                <div>
                  <SectionHeading title={s.title} />
                  <p className={`leading-relaxed mb-8 ${dark ? "text-parchment/80" : "text-char/80"}`}>
                    {s.desc}
                  </p>
                  <Link
                    to="/booking"
                    className="inline-block border border-ember text-ember px-6 py-3 text-sm tracking-wide hover:bg-ember hover:text-parchment transition-colors"
                  >
                    Book This Service
                  </Link>
                </div>
              </div>

              {s.pricing && (
                <div className="grid md:grid-cols-2 gap-x-14 mt-4">
                  {s.pricing(dark)}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
