// NavLink — a link of the header, rendered on the server as a plain <a>.
//
// next/link is a client component: each of the ~190 links would be hydrated on
// its own and prefetched in the background. Here NavController catches the click
// on [data-nav-link] and opens the page without a reload, and loads it ahead
// when the pointer or the focus is on the link. The links are still copied into
// the RSC payload, as all server markup is. Without JavaScript it is an ordinary
// link. Links to other sites have no attribute and open as usual.

import type React from "react";

type Props = { href: string; className?: string; children: React.ReactNode };

export default function NavLink({ href, className, children }: Props) {
  const internal = href.startsWith("/") && !href.startsWith("//");
  return (
    <a href={href} className={className} data-nav-link={internal ? "" : undefined}>
      {children}
    </a>
  );
}
