import { useMutation, useQuery } from "@tanstack/react-query";

export type ReportTrackingPayload = {
  lang: "en" | "pt";
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  landing_url: string;
  referrer: string;
  website: string;
};

export type ReportLeadPayload = ReportTrackingPayload & {
  name: string;
  email: string;
  organisation: string;
  profile: string;
  consent: true;
  updates: boolean;
};

export type EventRsvpPayload = ReportTrackingPayload & {
  name: string;
  email: string;
  institution: string;
  phone_code: string;
  phone_number: string;
  consent: true;
  updates: boolean;
};

export type EventInterestPayload = ReportTrackingPayload & {
  name: string;
  email: string;
  phone_code: string;
  phone_number: string;
  consent: true;
  updates: boolean;
};

export type EventSponsorsPage = "event" | "report";

export type EventSponsor = {
  name: string;
  url: string;
  logo: string;
};

const postJson = async (endpoint: string, payload: unknown) => {
  const response = await fetch(endpoint, {
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(
      `Failed to submit ${endpoint} (status ${response.status}).`,
    );
  }

  return response.json();
};

const submitReportLead = (payload: ReportLeadPayload) =>
  postJson("/api/report-lead", payload);

const submitEventRsvp = (payload: EventRsvpPayload) =>
  postJson("/api/event-rsvp", payload);

const submitEventInterest = (payload: EventInterestPayload) =>
  postJson("/api/event-interest", payload);

const getEventSponsors = async (page: EventSponsorsPage) => {
  const response = await fetch(
    `/api/event-sponsors?page=${encodeURIComponent(page)}`,
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load event sponsors (status ${response.status}).`,
    );
  }

  const data = await response.json();

  return (Array.isArray(data?.sponsors) ? data.sponsors : []) as EventSponsor[];
};

const getReportRelease = async () => {
  const response = await fetch("/api/report-release", { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      `Failed to load report release (status ${response.status}).`,
    );
  }

  const data = await response.json();

  return data?.released !== false;
};

export const useReportRelease = () => {
  return useQuery({
    queryFn: getReportRelease,
    queryKey: ["report-release"],
    retry: false,
    staleTime: 0,
  });
};

const getReportDownloadUrl = async (lang: ReportLeadPayload["lang"]) => {
  const fallbackUrl = `/api/report-download?lang=${lang}`;

  try {
    const response = await fetch(`${fallbackUrl}&format=json`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return fallbackUrl;
    }

    const data = await response.json();

    return typeof data?.url === "string" && data.url ? data.url : fallbackUrl;
  } catch {
    return fallbackUrl;
  }
};

const submitReportLeadAndGetDownloadUrl = async (
  payload: ReportLeadPayload,
) => {
  await submitReportLead(payload);

  return getReportDownloadUrl(payload.lang);
};

export const useReportLeadMutation = (onSuccess?: (url: string) => void) => {
  return useMutation({
    mutationFn: submitReportLeadAndGetDownloadUrl,
    onSuccess,
  });
};

export const useEventRsvpMutation = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: submitEventRsvp,
    onSuccess,
  });
};

export const useEventInterestMutation = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: submitEventInterest,
    onSuccess,
  });
};

export const useEventSponsors = (page: EventSponsorsPage) => {
  return useQuery({
    queryFn: () => getEventSponsors(page),
    queryKey: ["event-sponsors", page],
    retry: false,
  });
};
