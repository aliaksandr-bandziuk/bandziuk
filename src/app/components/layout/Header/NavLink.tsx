// NavLink — a link of the header, rendered on the server as a plain <a>.
//
// next/link is a client component: every link would travel to the browser twice
// and be hydrated on its own. Here NavController catches the click on
// [data-nav-link] and opens the page without a reload, and loads it ahead when
// the pointer or the focus is on the link. Without JavaScript it is an ordinary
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
