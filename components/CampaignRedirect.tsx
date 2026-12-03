"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode, type Ref } from "react";
import { trackCampaignView, trackContact } from "@/lib/meta";
import { campaignWhatsappMessage, site, whatsappHref, type Campaign } from "@/lib/site";

const SECONDS = 5;
const RING = 2 * Math.PI * 58;

export function CampaignRedirect({ campaign }: { campaign: Campaign }) {
  const message = campaignWhatsappMessage(campaign.nameLabel, campaign.formatLabel);
  const href = whatsappHref(message);
  const [left, setLeft] = useState(SECONDS);
  const [sent, setSent] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const cancelledRef = useRef(false);
  const gone = useRef(false);
  const collected = useRef<Promise<boolean>>(Promise.resolve(false));

  useEffect(() => {
    const pending = trackCampaignView(campaign.name, campaign.format);
    collected.current = pending;
    let active = true;
    void pending.then((ok) => {
      if (active) setSent(ok);
    });
    return () => {
      active = false;
    };
  }, [campaign.name, campaign.format]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLeft((value) => {
        if (cancelledRef.current) return value;
        return value <= 1 ? 0 : value - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (cancelled || left > 0) return;
    let active = true;
    void leave();
    return () => {
      active = false;
    };
    async function leave() {
      if (gone.current || cancelledRef.current) return;
      gone.current = true;
      await Promise.race([collected.current, wait(1500)]);
      if (!active || cancelledRef.current) return;
      await trackContact(campaign.name, campaign.format);
      if (!active || cancelledRef.current) return;
      window.location.assign(href);
    }
  }, [cancelled, left, campaign.name, campaign.format, href]);

  function cancel() {
    cancelledRef.current = true;
    setCancelled(true);
  }

  function openNow() {
    if (gone.current) return;
    gone.current = true;
    cancelledRef.current = true;
    setCancelled(true);
    void collected.current.then(() => trackContact(campaign.name, campaign.format)).finally(() => {
      window.location.assign(href);
    });
  }

  const offset = RING * (1 - left / SECONDS);

  return (
    <main id="conteudo" className="campaign-redirect relative grid min-h-[100dvh] place-items-center overflow-hidden bg-ink px-5 py-8 text-sand">
      <a href="/" className="absolute left-5 top-5 md:left-8 md:top-6" aria-label={site.name}>
        <img src="/logo.png" alt="" className="h-10 w-auto" draggable={false} />
      </a>

      <section className="rise w-full max-w-xl text-center" aria-live="polite">
        <div className="relative mx-auto grid h-20 w-20 place-items-center">
          <svg viewBox="0 0 140 140" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(244,239,230,0.12)" strokeWidth="7" />
            <circle
              cx="70"
              cy="70"
              r="58"
              fill="none"
              stroke="#7ed4d2"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <p className="display text-4xl leading-none">{left}</p>
        </div>
        <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sand/55">
          {cancelled ? "Parado" : left === 1 ? "segundo" : "segundos"}
        </p>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-teal">Mensagem</p>
        <h1 className="display mt-2 text-[clamp(1.8rem,5vw,3.25rem)] uppercase leading-[0.9] tracking-[-0.04em]">
          {campaign.nameLabel}
          <span className="mt-1 block text-[0.72em] normal-case text-sand/80">e {campaign.formatLabel}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-sand/70">
          {cancelled ? "Redirecionamento cancelado. A visita já foi registrada." : "O WhatsApp abre com esta mensagem."}
        </p>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Step delay={80} done label={campaign.nameLabel} />
          <Step delay={140} done label={campaign.formatLabel} />
          <Step delay={200} done={sent} pending={!sent} label={sent ? "Visita registrada" : "Registrando visita"} />
        </ul>

        <div className="mt-1 flex flex-wrap items-center justify-center">
          <Magnetic href={href} wiggle onClick={openNow}>
            Abrir WhatsApp
          </Magnetic>
          {cancelled ? null : (
            <Magnetic onClick={cancel} tone="ghost">
              Cancelar
            </Magnetic>
          )}
        </div>
      </section>
    </main>
  );
}

function Step({
  done,
  pending = false,
  label,
  delay,
}: {
  done: boolean;
  pending?: boolean;
  label: string;
  delay: number;
}) {
  return (
    <li
      className="rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold ${
          done ? "bg-teal text-ink" : "border border-white/20 text-sand/70"
        } ${pending ? "redirect-spin" : ""}`}
        aria-hidden="true"
      >
        {done ? "✓" : ""}
      </span>
      <span className="font-semibold">{label}</span>
    </li>
  );
}

function Magnetic({
  children,
  href,
  onClick,
  wiggle = false,
  tone = "solid",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  wiggle?: boolean;
  tone?: "solid" | "ghost";
}) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const pull = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const targetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const loop = () => {
      const point = pull.current;
      point.x += (point.tx - point.x) * 0.18;
      point.y += (point.ty - point.y) * 0.18;
      const node = targetRef.current;
      if (node) node.style.transform = `translate3d(${point.x.toFixed(2)}px, ${point.y.toFixed(2)}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  function follow(event: PointerEvent<HTMLDivElement>) {
    const zone = zoneRef.current;
    if (!zone) return;
    const rect = zone.getBoundingClientRect();
    pull.current.tx = (event.clientX - (rect.left + rect.width / 2)) * 0.35;
    pull.current.ty = (event.clientY - (rect.top + rect.height / 2)) * 0.35;
  }

  function release() {
    pull.current.tx = 0;
    pull.current.ty = 0;
  }

  const className = `mag-btn ${tone === "ghost" ? "mag-ghost" : ""} ${wiggle ? "mag-wiggle" : ""}`;
  const inner = (
    <>
      <span className="mag-bg" />
      <span className="mag-label">{children}</span>
    </>
  );

  return (
    <div className="mag-zone" ref={zoneRef} onPointerMove={follow} onPointerLeave={release}>
      {href ? (
        <a
          ref={targetRef as Ref<HTMLAnchorElement>}
          href={href}
          className={className}
          onClick={(event) => {
            event.preventDefault();
            onClick?.();
          }}
        >
          {inner}
        </a>
      ) : (
        <button ref={targetRef as Ref<HTMLButtonElement>} type="button" className={className} onClick={onClick}>
          {inner}
        </button>
      )}
    </div>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
