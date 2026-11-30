import React from "react";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";

// Short Portable Text of the About blocks: paragraphs, bold and links only.
// A path on this site goes through next/link; a full address opens as is.
const components: PortableTextComponents = {
  block: { normal: ({ children }) => <p>{children}</p> },
  marks: {
    link: ({ children, value }) => {
      const href: string = value?.href ?? "";
      if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
      const external = /^https?:\/\//.test(href) && !href.includes("bandziuk.com");
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export default function ShortText({ value }: { value?: any[] }) {
  if (!value?.length) return null;
  return <PortableText value={value} components={components} />;
}
