"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export default function AppLink({ href, children, ...props }: AppLinkProps) {
  return <a href={href} {...props}>{children}</a>;
}
