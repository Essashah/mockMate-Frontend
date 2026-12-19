import { Suspense } from "react";

import { Logo } from "@/components/logo";
import { requireUser } from "@/lib/auth";

import { DesktopNav } from "./desktop-nav";
import { PRIMARY_LINKS, linksForRole } from "./links";
import { MobileNav } from "./mobile-nav";
import { NavList } from "./nav-list";
import { UserMenu, type ShellUser } from "./user-menu";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="relative mx-auto flex h-16 max-w-5xl items-center gap-6 px-4 sm:px-6">
        <Logo href="/subjects" />
        {/* The user is request data, so this part streams; the fallback keeps the layout stable. */}
        <Suspense fallback={<HeaderFallback />}>
          <UserNav />
        </Suspense>
      </div>
    </header>
  );
}

async function UserNav() {
  const user = await requireUser();
  const links = linksForRole(user.role);
  // Only what the menu renders goes to the client, not the whole profile.
  const shellUser: ShellUser = { name: user.fullName || user.email || "Account", email: user.email };

  return (
    <>
      <DesktopNav links={links} />
      <div className="ml-auto flex items-center">
        <UserMenu user={shellUser} />
        <MobileNav links={links} user={shellUser} />
      </div>
    </>
  );
}

function HeaderFallback() {
  return (
    <>
      <NavList links={PRIMARY_LINKS} />
      <div className="ml-auto flex items-center" aria-hidden="true">
        <div className="hidden h-10 w-36 animate-pulse rounded-full bg-slate-100 md:block" />
        <div className="size-11 animate-pulse rounded-lg bg-slate-100 md:hidden" />
      </div>
    </>
  );
}
