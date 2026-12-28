const socials = [
  { label: "Instagram", href: "https://www.instagram.com/chefwalis" },
  { label: "Facebook", href: "https://www.facebook.com/share/1CjTWbVeTK/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chef-walis-ba1018117" },
];

export default function Footer() {
  return (
    <footer className="bg-char text-parchment">
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <img src="/brand/logo-light.png" alt="Chef Walis" className="h-16 w-auto mb-4" />
          <p className="text-parchment/70 text-sm leading-relaxed max-w-xs">
            Culinary artistry, mixology craft, and unforgettable events —
            brought to your table.
          </p>
        </div>

        <div>
          <p className="text-sm tracking-wide text-ember mb-3">Follow</p>
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-parchment/80 hover:text-ember transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm tracking-wide text-ember mb-3">Get in touch</p>
          <p className="text-sm text-parchment/80">hello@chefwalis.com</p>
          <p className="text-sm text-parchment/80 mt-1">Jos, Plateau State, Nigeria</p>
        </div>
      </div>
      <div className="border-t border-parchment/10 py-6 text-center text-xs text-parchment/50">
        © {new Date().getFullYear()} Chef Walis. All rights reserved.
      </div>
    </footer>
  );
}
