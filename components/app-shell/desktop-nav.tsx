"use client";

import { usePathname } from "next/navigation";

import type { NavLink } from "./links";
import { NavList } from "./nav-list";

export function DesktopNav({ links }: { links: readonly NavLink[] }) {
  return <NavList links={links} pathname={usePathname()} />;
}
