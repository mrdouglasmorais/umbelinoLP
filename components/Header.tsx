"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { trackContact } from "@/lib/meta";
import { chapters, defaultWhatsappMessage, scrollToChapter, site, whatsappHref } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(chapters[0].id);
  const onStory = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    const jumpFromHash = () => {
      const id = window.location.hash.replace("#", "");
      const chapter = chapters.find((item) => item.id === id);
      if (!chapter) return;
      let left = 12;
      const attempt = () => {
        if (scrollToChapter(chapter.progress, "auto") || left <= 0) return;
        left -= 1;
        requestAnimationFrame(attempt);
      };
      attempt();
    };

    const onScroll = () => {
      const story = document.querySelector<HTMLElement>(".story");
      if (!story) return;
      const total = story.offsetHeight - window.innerHeight;
      const progress = total > 0 ? window.scrollY / total : 0;
      let current: string = chapters[0].id;
      for (const chapter of chapters) {
        if (progress + 0.03 >= chapter.progress) current = chapter.id;
      }
      setActive(current);
    };

    jumpFromHash();
    onScroll();
    window.addEventListener("hashchange", jumpFromHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", jumpFromHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  function go(id: string, progress: number) {
    setOpen(false);
    if (scrollToChapter(progress)) {
      history.replaceState(null, "", `#${id}`);
      setActive(id);
      return;
    }
    window.location.href = `/#${id}`;
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="flex h-20 items-center px-5 md:px-8">
        <Link href="/" aria-label={site.name} className="pointer-events-auto" onClick={() => go("inicio", 0)}>
          <img src="/logo.png" alt="" className="h-11 w-auto" draggable={false} />
        </Link>
      </div>

      {open ? (
        <button type="button" className="sider-shade pointer-events-auto" aria-label="Fechar seções" onClick={() => setOpen(false)} />
      ) : null}

      <nav className={`sider pointer-events-auto ${open ? "is-open" : ""}`} aria-label="Seções">
        <div className="sider-panel">
          <button
            type="button"
            className="sider-handle"
            aria-expanded={open}
            aria-controls="menu-secoes"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Fechar seções" : "Abrir seções"}</span>
            <i />
          </button>
          <ol id="menu-secoes" className="sider-list">
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <button
                  type="button"
                  style={{ ["--d" as string]: index }}
                  className={onStory && active === chapter.id ? "is-active" : ""}
                  onClick={() => go(chapter.id, chapter.progress)}
                >
                  <span className="sider-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="sider-label">{chapter.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="sider-foot">
            <Link href="/politicas" className="sider-policies" style={{ ["--d" as string]: chapters.length }} onClick={() => setOpen(false)}>
              <span className="sider-index">·</span>
              <span className="sider-label">Políticas</span>
            </Link>
            <a
              className="sider-wa"
              aria-label="WhatsApp"
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact()}
            >
              <span className="sider-wa-mark" aria-hidden="true">
                W
              </span>
              <span className="sider-wa-full">WhatsApp</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
