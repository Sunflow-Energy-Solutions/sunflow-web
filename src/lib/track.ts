/**
 * Ad conversion tracking. Reports a completed enquiry to Google Ads and Meta (Facebook / Instagram) so ad campaigns can
 * see which ads bring leads. It does nothing unless the tags are switched on with these environment variables (Vercel):
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          e.g. AW-123456789
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  the conversion label of the "Lead" conversion, e.g. AbCdEfGhIjKlMnOp
 *   NEXT_PUBLIC_META_PIXEL_ID          e.g. 1234567890123456
 * No personal details (name, phone, email) are ever sent: only the kind of enquiry.
 */
type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

export type LeadKind = "quote" | "contact" | "chat" | "ev_order";

export function trackLead(kind: LeadKind) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: Gtag; fbq?: Fbq; dataLayer?: unknown[] };
  try {
    (w.dataLayer ??= []).push({ event: "sunflow_lead", lead_kind: kind });
    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;
    if (w.gtag && adsId && label) w.gtag("event", "conversion", { send_to: `${adsId}/${label}`, lead_kind: kind });
    if (w.fbq) w.fbq("track", "Lead", { content_category: kind });
  } catch {
    // Tracking must never break a form.
  }
}
