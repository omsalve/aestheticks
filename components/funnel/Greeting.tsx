"use client";

import { firstName, useLead } from "./lead";

/** "Hi Riya," once we know who it is; the fallback renders on the server and first paint. */
export function Greeting({ fallback, suffix = "," }: { fallback: string; suffix?: string }) {
  const name = firstName(useLead().name);
  return <>{name ? `${name}${suffix}` : fallback}</>;
}

/** Thank-you copy that depends on how the application ended (booked a slot vs. under review). */
export function IfBooked({ booked, review }: { booked: React.ReactNode; review: React.ReactNode }) {
  const status = useLead().status;
  return <>{status === "review" ? review : booked}</>;
}
