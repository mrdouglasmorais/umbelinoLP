"use client";

import { useEffect, useRef } from "react";
import { Magnetic } from "@/components/Magnetic";
import { trackCampaignView } from "@/lib/meta";
import {
  campaignWhatsappMessage,
  defaultWhatsappMessage,
  places,
  portfolio,
  site,
  whatsappHref,
  type Campaign,
  campaignPageUrl,
} from "@/lib/site";

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function span(progress: number, start: number, end: number) {
  return clamp((progress - start) / (end - start));
}

function fade(progress: number, fadeIn: [number, number], fadeOut: [number, number]) {
  return clamp(Math.min(span(progress, fadeIn[0], fadeIn[1]), 1 - span(progress, fadeOut[0], fadeOut[1])));
}

function ease(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function setScene(element: HTMLElement, opacity: number, y = 0) {
  element.style.opacity = String(opacity);
  element.style.transform = `translate3d(0, ${y}px, 0)`;
  element.style.pointerEvents = opacity > 0.45 ? "auto" : "none";
}

export function ScrollStory({ campaign }: { campaign?: Campaign }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!campaign) return;
    trackCampaignView(campaign.name, campaign.format);
  }, [campaign]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = root.querySelector<HTMLVideoElement>("[data-video]");
    const sound = root.querySelector<HTMLButtonElement>("[data-sound]");

    if (video && reduced) video.controls = true;

    const onSound = () => {
      if (!video || !sound) return;
      video.muted = !video.muted;
      const label = sound.querySelector(".mag-label");
      if (label) label.textContent = video.muted ? "Ativar som" : "Silenciar";
      if (!video.muted) void video.play().catch(() => undefined);
    };
    sound?.addEventListener("click", onSound);

    if (reduced) {
      return () => sound?.removeEventListener("click", onSound);
    }

    const nodes = {
      intro: root.querySelector<HTMLElement>("[data-scene='intro']")!,
      coast: root.querySelector<HTMLElement>("[data-scene='coast']")!,
      film: root.querySelector<HTMLElement>("[data-scene='film']")!,
      manifesto: root.querySelector<HTMLElement>("[data-scene='manifesto']")!,
      railScene: root.querySelector<HTMLElement>("[data-scene='rail']")!,
      finale: root.querySelector<HTMLElement>("[data-scene='finale']")!,
      paradise: root.querySelector<HTMLElement>("[data-shot='paradise']")!,
      curve: root.querySelector<HTMLElement>("[data-shot='curve']")!,
      terrace: root.querySelector<HTMLElement>("[data-shot='terrace']")!,
      boardwalk: root.querySelector<HTMLElement>("[data-shot='boardwalk']")!,
      dimmer: root.querySelector<HTMLElement>("[data-dimmer]")!,
      marquee: root.querySelector<HTMLElement>("[data-marquee]")!,
      chapter: root.querySelector<HTMLElement>("[data-chapter]")!,
      hint: root.querySelector<HTMLElement>("[data-hint]")!,
      progress: root.querySelector<HTMLElement>("[data-progress]")!,
      portal: root.querySelector<HTMLElement>("[data-portal]")!,
      rail: root.querySelector<HTMLElement>("[data-rail]")!,
      railWindow: root.querySelector<HTMLElement>("[data-rail-window]")!,
    };

    let frame = 0;

    const paint = () => {
      frame = 0;
      const total = root.offsetHeight - window.innerHeight;
      const traveled = clamp(-root.getBoundingClientRect().top, 0, Math.max(total, 0));
      const progress = total > 0 ? traveled / total : 0;

      const intro = 1 - ease(span(progress, 0.08, 0.15));
      const coast = fade(progress, [0.15, 0.22], [0.3, 0.36]);
      const film = fade(progress, [0.36, 0.43], [0.52, 0.58]);
      const manifesto = fade(progress, [0.58, 0.64], [0.7, 0.76]);
      const rail = fade(progress, [0.74, 0.8], [0.9, 0.95]);
      const finale = ease(span(progress, 0.92, 0.98));
      const curve = fade(progress, [0.08, 0.16], [0.32, 0.4]);
      const terrace = fade(progress, [0.52, 0.6], [0.74, 0.82]);
      const boardwalk = finale;

      setScene(nodes.intro, intro, -ease(span(progress, 0.08, 0.16)) * 48);
      setScene(nodes.coast, coast, (1 - ease(span(progress, 0.15, 0.24))) * 36);
      setScene(nodes.film, film, (1 - ease(span(progress, 0.36, 0.44))) * 28);
      setScene(nodes.manifesto, manifesto, (1 - ease(span(progress, 0.58, 0.66))) * 28);
      setScene(nodes.railScene, rail);
      setScene(nodes.finale, finale, (1 - finale) * 24);

      nodes.paradise.style.opacity = String(1 - ease(span(progress, 0.05, 0.17)));

      const curveOpen = ease(span(progress, 0.08, 0.18));
      nodes.curve.style.opacity = String(curve);
      nodes.curve.style.clipPath = `inset(${(1 - curveOpen) * 12}% ${(1 - curveOpen) * 8}%)`;
      nodes.curve.style.transform = `scale(${1.14 - ease(span(progress, 0.08, 0.36)) * 0.12})`;

      nodes.terrace.style.opacity = String(terrace);
      nodes.terrace.style.transform = `scale(${1.1 - ease(span(progress, 0.52, 0.76)) * 0.08})`;

      nodes.boardwalk.style.opacity = String(boardwalk * 0.55);
      nodes.boardwalk.style.transform = `scale(${1.08 - finale * 0.04})`;

      nodes.dimmer.style.opacity = String(Math.max(terrace * 0.28, boardwalk * 0.55));

      nodes.marquee.style.opacity = String(coast * 0.7);
      nodes.marquee.style.transform = `translate3d(${(0.24 - progress) * 36}vw, 0, 0)`;

      nodes.portal.style.transform = `scale(${0.86 + ease(span(progress, 0.36, 0.48)) * 0.14})`;

      const travel = ease(span(progress, 0.78, 0.9));
      const maxShift = Math.max(0, nodes.rail.scrollWidth - nodes.railWindow.clientWidth);
      nodes.rail.style.transform = `translate3d(${-travel * maxShift}px, 0, 0)`;

      nodes.progress.style.transform = `scaleX(${progress})`;
      nodes.hint.style.opacity = String(1 - span(progress, 0.02, 0.08));

      const chapter =
        progress < 0.14 ? "01" : progress < 0.34 ? "02" : progress < 0.54 ? "03" : progress < 0.74 ? "04" : progress < 0.92 ? "05" : "06";
      if (nodes.chapter.textContent !== chapter) nodes.chapter.textContent = chapter;

      if (video) {
        const active = film > 0.35;
        if (active && video.paused && video.dataset.pending !== "1") {
          video.dataset.pending = "1";
          void video.play().finally(() => {
            video.dataset.pending = "0";
          });
        } else if (!active && !video.paused) {
          video.pause();
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      sound?.removeEventListener("click", onSound);
    };
  }, []);

  const message = campaign
    ? campaignWhatsappMessage(campaign.nameLabel, campaign.formatLabel, campaignPageUrl(campaign.name))
    : defaultWhatsappMessage;

  return (
    <section ref={rootRef} className="story" aria-label="Umbelino Imóveis, alto padrão em Itapema e região">
      <div className="stage">
        <div className="media-stack">
          <img
            data-shot="paradise"
            className="shot shot-paradise"
            src="/media/cove.jpg"
            alt="Baía de água verde, ilha e varanda com vista para o mar"
            draggable={false}
          />
          <img data-shot="curve" className="shot shot-curve" src="/media/curve.jpg" alt="Orla do litoral norte de Santa Catarina" draggable={false} />
          <img data-shot="terrace" className="shot shot-terrace" src="/media/terrace.jpg" alt="Terraço com piscina e vista para o mar" draggable={false} />
          <img data-shot="boardwalk" className="shot shot-boardwalk" src="/media/boardwalk.jpg" alt="Caminho à beira-mar em um condomínio de alto padrão" draggable={false} />
          <div className="veil" />
          <div data-dimmer className="dimmer" />
        </div>

        <p className="marquee" data-marquee aria-hidden="true">
          ITAPEMA
        </p>

        <div data-scene="intro" className="scene scene-intro">
          <img className="still" src="/media/cove.jpg" alt="" draggable={false} />
          <div>
            <p className="kicker">
              {campaign ? `${campaign.formatLabel} · ${campaign.nameLabel}` : "Itapema e o litoral norte"}
            </p>
            <h1>
              <span className="line line-small">Imóveis de</span>
              <span className="line line-big">alto padrão</span>
              <span className="line line-place">em Itapema e região</span>
            </h1>
          </div>
        </div>

        <div data-scene="coast" className="scene scene-coast">
          <div className="coast-copy">
            <p className="kicker">Itapema · Meia Praia · região</p>
            <h2>
              O mar
              <br />
              virou
              <br />
              endereço.
            </h2>
            <p className="lede">
              Frente mar, quadra mar e lançamentos, para morar ou investir. O escritório fica na Meia Praia.
            </p>
          </div>
        </div>

        <div data-scene="film" className="scene scene-film">
          <div className="film-copy">
            <p className="kicker">Oportunidade imperdível</p>
            <h2>
              San Diego
              <br />
              Itapema
            </h2>
            <p className="lede">Alto padrão na orla. Assista e fale com a Umbelino para conhecer.</p>
          </div>
          <div data-portal className="portal">
            <video
              data-video
              poster="/media/poster.jpg"
              playsInline
              muted
              loop
              preload="metadata"
              aria-label="Vídeo do San Diego Itapema, apresentado pela Umbelino Imóveis"
            >
              <source src="/media/reel.mp4" type="video/mp4" />
            </video>
            <Magnetic sound tone="ghost" zoneClassName="sound-zone">
              Ativar som
            </Magnetic>
          </div>
        </div>

        <div data-scene="manifesto" className="scene scene-manifesto">
          <div className="manifesto-copy">
            <p className="kicker">
              {site.broker} · CRECI {site.creci}
            </p>
            <h2>Há 13 anos do lado de quem decide.</h2>
            <p className="lede">
              Compra, venda, locação e assessoria. A conversa é direta: o que o imóvel entrega e para quem ele serve.
            </p>
          </div>
        </div>

        <div data-scene="rail" className="scene scene-rail">
          <div className="rail-head">
            <p className="kicker">A região</p>
            <h2>
              Cinco destinos.
              <br />
              O melhor metro quadrado do Brasil.
            </h2>
          </div>
          <div data-rail-window className="rail-window">
            <div data-rail className="rail">
              {places.map((place) => (
                <article data-card key={place.name} className="card">
                  <img src={place.image} alt="" draggable={false} />
                  <div>
                    <span>{place.index}</span>
                    <h3>{place.name}</h3>
                    <p>{place.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div data-scene="finale" className="scene scene-finale">
          <div className="finale-copy">
            <p className="kicker">{campaign ? `Campanha ${campaign.nameLabel}` : "Próximo passo"}</p>
            <h2>Diga o que você procura.</h2>
            <p className="lede">
              Atendimento direto no WhatsApp, a partir da Meia Praia. {site.addressLines[0]}.
            </p>
            <div className="actions">
              <Magnetic href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" wiggle>
                Falar no WhatsApp
              </Magnetic>
              <Magnetic href={site.listings} target="_blank" rel="noopener noreferrer" tone="ghost">
                Ver imóveis no site
              </Magnetic>
            </div>
            <div className="portfolio">
              {portfolio.map((item) => (
                <Magnetic key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" tone="ghost" className="mag-fit" zoneClassName="mag-zone-tight">
                  {item.label}
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        <p data-chapter className="chapter">
          01
        </p>
        <p data-hint className="hint">
          <span>Role</span>
          <i />
        </p>
        <div data-progress className="progress" />
      </div>
    </section>
  );
}
