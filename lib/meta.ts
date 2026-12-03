export function whenFbq(run: () => void, timeout = 8000) {
  return new Promise<boolean>((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    const started = Date.now();
    const attempt = () => {
      if (typeof window.fbq === "function") {
        run();
        resolve(true);
        return;
      }
      if (Date.now() - started > timeout) {
        resolve(false);
        return;
      }
      window.setTimeout(attempt, 150);
    };

    attempt();
  });
}

const recentCampaigns = new Map<string, { at: number; pending: Promise<boolean> }>();

function send(event: string, params?: Record<string, string>, custom = false) {
  window.fbq?.(custom ? "trackCustom" : "track", event, params);
}

export function trackCampaignView(name: string, format: string) {
  const key = `${name}::${format}`;
  const now = Date.now();
  const recent = recentCampaigns.get(key);
  if (recent && now - recent.at < 1500) return recent.pending;

  const pending = whenFbq(() => {
    const params = {
      content_name: name,
      content_category: format,
      content_type: "ad_campaign",
    };
    send("ViewContent", params);
    send("CampaignCallback", { campaign_name: name, ad_format: format }, true);
  });
  recentCampaigns.set(key, { at: now, pending });
  return pending;
}

export function trackHandoff(name?: string, format?: string) {
  return whenFbq(() => {
    const params = {
      content_name: name || "alto-padrao",
      content_category: format || "whatsapp",
    };
    send("Contact", params);
    send("Lead", params);
  }, 1200);
}

export function trackContact(name?: string, format?: string) {
  return trackHandoff(name, format);
}

export function trackLink(anchor: HTMLAnchorElement) {
  const href = anchor.href;
  const label = (anchor.getAttribute("aria-label") || anchor.textContent || "").replace(/\s+/g, " ").trim();

  if (/wa\.me|whatsapp\.com/.test(href)) {
    return trackHandoff(label || "whatsapp", "whatsapp");
  }
  if (href.startsWith("tel:")) {
    return whenFbq(() => send("Contact", { content_name: "telefone", content_category: "phone" }));
  }
  if (href.startsWith("mailto:")) {
    return whenFbq(() => send("Contact", { content_name: "email", content_category: "email" }));
  }
  if (href.includes("umbelinoimoveis.com.br")) {
    return whenFbq(() =>
      send("ViewContent", {
        content_name: label || "imoveis",
        content_category: "site",
        content_type: "listing",
      }),
    );
  }
  if (/instagram\.com\/umbelinoimoveis|facebook\.com\/umbelinoimoveisitapema/.test(href)) {
    return whenFbq(() =>
      send("ViewContent", {
        content_name: label || "social",
        content_category: "social",
        content_type: "profile",
      }),
    );
  }
  return Promise.resolve(false);
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}
