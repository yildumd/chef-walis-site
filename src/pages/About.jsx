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
          <h1 className="font-display text-parchment text-5xl">Walkat Mercy Wambutda</h1>
          <p className="text-parchment/70 mt-2 text-lg">Known as ChefWalis</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-char/80 leading-relaxed text-lg mb-6">
          ChefWalis is a culinary entrepreneur who has drawn on a wealth of
          life experience to carve out her own niche in the world of
          gastronomy. A graduate of Mass Communication (B.Sc.) from Plateau
          State University, Bokkos, she has combined that academic
          foundation with a genuine passion for the culinary arts to build a
          thriving career.
        </p>
        <p className="text-char/80 leading-relaxed text-lg mb-6">
          Her commitment to excellence runs deep: she holds certification as
          a Hospitality Industry Master Trainer from the Institute for
          Tourism Professionals of Nigeria, and is an internationally
          certified Food Safety Master through the London Professional
          Training Center. She has also sharpened her entrepreneurial edge
          through Y Combinator's Startup School and the Next Economy
          program, and placed 1st runner-up in the Startup Grind Pitch
          Battle.
        </p>
        <p className="text-char/80 leading-relaxed text-lg mb-6">
          As principal trainer at Golbees Catering School, she mentors and
          trains aspiring culinary professionals. She's also the creative
          force behind CHEFWALIS, a growing community exploring pastry,
          bakery, cookery, and mixology — engaging an audience that comes
          for the craft and stays for the service.
        </p>
        <p className="text-char/80 leading-relaxed text-lg mb-6">
          Beyond the kitchen, ChefWalis is driven by a desire to use her
          craft to positively influence the world around her — inspiring
          others, fostering growth, and building a legacy rooted in
          creativity and dedication.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-14 pt-14 border-t border-char/10">
          <Credential
            title="Hospitality Industry Master Trainer"
            org="Institute for Tourism Professionals of Nigeria"
          />
          <Credential
            title="Certified Food Safety Master"
            org="London Professional Training Center"
          />
          <Credential
            title="Startup School Alum"
            org="Y Combinator"
          />
          <Credential
            title="1st Runner-Up"
            org="Startup Grind Pitch Battle"
          />
        </div>
      </section>
    </div>
  );
}

function Credential({ title, org }) {
  return (
    <div className="border-l-2 border-ember pl-4">
      <p className="font-display text-lg leading-snug">{title}</p>
      <p className="text-char/60 text-sm mt-1">{org}</p>
    </div>
  );
}
