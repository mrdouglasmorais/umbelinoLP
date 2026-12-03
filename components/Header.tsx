"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Magnetic } from "@/components/Magnetic";
import { chapters, defaultWhatsappMessage, scrollToChapter, site, whatsappHref } from "@/lib/site";

const dock = [
  chapters[0],
  chapters[2],
  chapters[4],
  chapters[5],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(chapters[0].id);
  const onStory = pathname === "/";
  const dockRef = useRef<HTMLElement>(null);

  function magnify(event: PointerEvent<HTMLElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = dockRef.current?.querySelectorAll<HTMLElement>(".dock-item");
    if (!items) return;
    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (rect.left + rect.width / 2));
      const influence = Math.max(0, 1 - distance / 110);
      item.style.setProperty("--dock-scale", (1 + influence * 0.45).toFixed(3));
    });
  }

  function resetDock() {
    dockRef.current?.querySelectorAll<HTMLElement>(".dock-item").forEach((item) => {
      item.style.setProperty("--dock-scale", "1");
    });
  }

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
      <div className="brand-bar flex h-20 items-center px-5 md:px-8">
        <Link href="/" aria-label={site.name} className="pointer-events-auto" onClick={() => go("inicio", 0)}>
          <img src="/logo.png" alt="" className="h-11 w-auto" draggable={false} />
        </Link>
      </div>

      {open ? (
        <button type="button" className="sider-shade pointer-events-auto" aria-label="Fechar seções" onClick={() => setOpen(false)} />
      ) : null}

      <nav className={`sider pointer-events-auto ${open ? "is-open" : ""}`} aria-label="Seções">
        <div className="sider-panel">
          <Magnetic
            zoneClassName="mag-zone-tight"
            className="sider-handle"
            ariaLabel={open ? "Fechar seções" : "Abrir seções"}
            ariaExpanded={open}
            ariaControls="menu-secoes"
            onClick={() => setOpen((value) => !value)}
          >
            <i />
          </Magnetic>
          <ol id="menu-secoes" className="sider-list">
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <Magnetic
                  tone="plain"
                  zoneClassName="mag-zone-tight mag-zone-block"
                  style={{ ["--d" as string]: index }}
                  className={onStory && active === chapter.id ? "is-active" : ""}
                  onClick={() => go(chapter.id, chapter.progress)}
                >
                  <span className="sider-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="sider-label">{chapter.label}</span>
                </Magnetic>
              </li>
            ))}
          </ol>
          <div className="sider-foot">
            <Magnetic
              href="/politicas"
              tone="plain"
              zoneClassName="mag-zone-tight mag-zone-block"
              className="sider-policies"
              style={{ ["--d" as string]: chapters.length }}
              onClick={() => setOpen(false)}
            >
              <span className="sider-index">·</span>
              <span className="sider-label">Políticas</span>
            </Magnetic>
            <Magnetic
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              wiggle
              zoneClassName="mag-zone-tight"
              className="sider-wa"
              ariaLabel="WhatsApp"
            >
              <span className="sider-wa-mark" aria-hidden="true">
                W
              </span>
              <span className="sider-wa-full">WhatsApp</span>
            </Magnetic>
          </div>
        </div>
      </nav>

      <nav
        ref={dockRef}
        className="dock pointer-events-auto"
        aria-label="Seções"
        onPointerMove={magnify}
        onPointerLeave={resetDock}
      >
        {dock.map((chapter) => {
          const number = String(chapters.findIndex((item) => item.id === chapter.id) + 1).padStart(2, "0");
          return (
            <div className="dock-item" key={chapter.id}>
              <p className="dock-tip" role="tooltip">
                {chapter.label}
              </p>
              <Magnetic
                tone="ghost"
                zoneClassName="mag-zone-tight"
                className={onStory && active === chapter.id ? "dock-key is-active" : "dock-key"}
                ariaLabel={chapter.label}
                onClick={() => go(chapter.id, chapter.progress)}
              >
                .{number}
              </Magnetic>
            </div>
          );
        })}
      </nav>
    </header>
  );
}
