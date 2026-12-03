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

export function trackCampaignView(name: string, format: string) {
  const key = `${name}::${format}`;
  const now = Date.now();
  const recent = recentCampaigns.get(key);
  if (recent && now - recent.at < 1500) return recent.pending;

  const pending = whenFbq(() => {
    window.fbq?.("track", "ViewContent", {
      content_name: name,
      content_category: format,
      content_type: "ad_campaign",
    });
    window.fbq?.("trackCustom", "CampaignCallback", {
      campaign_name: name,
      ad_format: format,
    });
  });
  recentCampaigns.set(key, { at: now, pending });
  return pending;
}

export function trackContact(name?: string, format?: string) {
  return whenFbq(() => {
    window.fbq?.("track", "Contact", {
      content_name: name || "alto-padrao",
      content_category: format || "site",
    });
  }, 1200);
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}
