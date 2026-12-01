"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  timezone: string;
  /** Working weekdays, 0 = Sunday … 6 = Saturday. */
  days: number[];
  from: number;
  to: number;
  openText?: string;
  closedText?: string;
  className?: string;
  children: React.ReactNode;
};

const WEEKDAY: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const pad = (n: number) => String(n).padStart(2, "0");

function partsIn(timeZone?: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
    ...(timeZone ? { timeZone } : {}),
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { h: Number(get("hour")) % 24, m: Number(get("minute")), wd: WEEKDAY[get("weekday")] ?? 1 };
}

// The only client code of the contacts page's time: it writes the current
// time into the elements marked inside it, turns the dial hands (CSS custom
// properties) and says whether it is working time. The schedule itself, the
// dial and every label are server HTML; without JavaScript only the live
// parts stay hidden.
//   [data-now]          local time of the city, HH:MM
//   [data-you-now]      the visitor's time, HH:MM
//   [data-you-zone]     the visitor's time zone name
//   [data-status-text]  openText or closedText
// On the root: data-live, data-open | data-closed, data-same (visitor is in
// the same time zone), --now-turn and --you-turn for the hands.
const LiveHours: React.FC<Props> = ({ timezone, days, from, to, openText, closedText, className, children }) => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let youZone = "";
    try {
      youZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch {}
    const update = () => {
      let here;
      try {
        here = partsIn(timezone);
      } catch {
        return;
      }
      const you = partsIn();
      const open = days.includes(here.wd) && here.h >= from && here.h < to;
      const same = here.h === you.h && here.m === you.m;
      el.querySelectorAll<HTMLElement>("[data-now]").forEach((n) => (n.textContent = `${pad(here.h)}:${pad(here.m)}`));
      el.querySelectorAll<HTMLElement>("[data-you-now]").forEach((n) => (n.textContent = `${pad(you.h)}:${pad(you.m)}`));
      el.querySelectorAll<HTMLElement>("[data-you-zone]").forEach((n) => (n.textContent = youZone));
      el.querySelectorAll<HTMLElement>("[data-status-text]").forEach((n) => (n.textContent = (open ? openText : closedText) ?? ""));
      el.toggleAttribute("data-open", open);
      el.toggleAttribute("data-closed", !open);
      el.toggleAttribute("data-same", same);
      // Noon at the top: 15° an hour, turned half a circle.
      el.style.setProperty("--now-turn", `${(here.h + here.m / 60) * 15 + 180}deg`);
      el.style.setProperty("--you-turn", `${(you.h + you.m / 60) * 15 + 180}deg`);
      el.setAttribute("data-live", "");
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, [timezone, days, from, to, openText, closedText]);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
};

export default LiveHours;
