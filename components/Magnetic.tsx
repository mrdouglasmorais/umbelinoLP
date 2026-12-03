"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode, type Ref } from "react";

type Tone = "solid" | "ghost" | "plain";

export function Magnetic({
  children,
  href,
  onClick,
  wiggle = false,
  tone = "solid",
  hold = false,
  target,
  rel,
  className = "",
  zoneClassName = "",
  ariaLabel,
  ariaExpanded,
  ariaControls,
  style,
  sound = false,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  wiggle?: boolean;
  tone?: Tone;
  hold?: boolean;
  target?: string;
  rel?: string;
  className?: string;
  zoneClassName?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  style?: CSSProperties;
  sound?: boolean;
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

  function activate(event: MouseEvent<HTMLElement>) {
    if (hold) {
      event.preventDefault();
      event.currentTarget.dataset.tracked = "1";
    }
    onClick?.();
  }

  const buttonClass = [
    "mag-btn",
    tone === "ghost" ? "mag-ghost" : "",
    tone === "plain" ? "mag-plain" : "",
    wiggle ? "mag-wiggle" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="mag-bg" />
      <span className="mag-label">{children}</span>
    </>
  );

  const shared = {
    className: buttonClass,
    style,
    "aria-label": ariaLabel,
    "aria-expanded": ariaExpanded,
    "aria-controls": ariaControls,
    "data-sound": sound ? "" : undefined,
    onClick: activate,
  };

  const internal = href?.startsWith("/") && !target && !hold;

  return (
    <div className={`mag-zone ${zoneClassName}`.trim()} ref={zoneRef} onPointerMove={follow} onPointerLeave={release}>
      {href && internal ? (
        <Link href={href} ref={targetRef as Ref<HTMLAnchorElement>} {...shared}>
          {inner}
        </Link>
      ) : href ? (
        <a href={href} target={target} rel={rel} ref={targetRef as Ref<HTMLAnchorElement>} {...shared}>
          {inner}
        </a>
      ) : (
        <button type="button" ref={targetRef as Ref<HTMLButtonElement>} {...shared}>
          {inner}
        </button>
      )}
    </div>
  );
}
