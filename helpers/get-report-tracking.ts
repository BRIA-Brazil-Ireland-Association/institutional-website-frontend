const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export const getReportTracking = (locale: string) => {
  const params = new URLSearchParams(window.location.search);
  const [utmSource, utmMedium, utmCampaign, utmContent, utmTerm] = UTM_KEYS.map(
    (key) => (params.get(key) ?? "").slice(0, 200),
  );

  return {
    lang: locale === "pt-BR" ? ("pt" as const) : ("en" as const),
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    utm_content: utmContent,
    utm_term: utmTerm,
    landing_url: window.location.href.split("#")[0].slice(0, 2000),
    referrer: document.referrer.slice(0, 2000),
  };
};
