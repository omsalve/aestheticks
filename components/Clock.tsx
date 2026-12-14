"use client";

import { useEffect, useState } from "react";

/* Mumbai time. Time is only read inside an effect, so the prerendered HTML holds the
   static fallback ("IST") and there's no "now" baked into the shell. */
export function Clock() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata", hour12: false });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <time suppressHydrationWarning>
      {t ? `${t} ` : ""}IST
    </time>
  );
}
