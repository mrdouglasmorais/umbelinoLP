import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: site.instagram, label: "Instagram", external: true },
  { href: site.facebook, label: "Facebook", external: true },
  { href: site.official, label: "Site oficial", external: true },
  { href: "/politicas", label: "Políticas", external: false },
];

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-foot-still">
        <img src="/media/shore.jpg" alt="" draggable={false} />
        <p className="site-foot-word" aria-hidden="true">
          Itapema
        </p>
      </div>
      <div className="site-foot-bar">
        <img src="/logo.png" alt={site.name} className="site-foot-logo" draggable={false} />
        <p>
          {site.addressLines.join(" · ")}
          <span>
            {site.broker} · CRECI {site.creci}
          </span>
        </p>
        <p>
          <a href={`tel:+${site.phoneE164}`}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <nav aria-label="Rodapé">
          {links.map((item) =>
            item.external ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
