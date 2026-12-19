import type { UserRole } from "@/lib/api/types";

export type NavLink = { href: string; label: string };

export const PRIMARY_LINKS: readonly NavLink[] = [
  { href: "/subjects", label: "Subjects" },
  { href: "/practice", label: "Practice" },
  { href: "/papers", label: "Papers" },
  { href: "/progress", label: "Progress" },
];

// Cosmetic only: /review and /admin enforce roles on the server with requireRole.
export function linksForRole(role: UserRole): NavLink[] {
  const links = [...PRIMARY_LINKS];
  if (role === "teacher" || role === "admin") {
    links.push({ href: "/review", label: "Review" });
  }
  if (role === "admin") {
    links.push({ href: "/admin", label: "Admin" });
  }
  return links;
}

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
