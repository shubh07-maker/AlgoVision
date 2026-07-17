"use client";

import Link from "next/link";
import { Menu, Waypoints } from "lucide-react";

import { mainNav, siteConfig } from "@/config/site";
import { useUiStore } from "@/store/ui-store";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/ui/navbar";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const isMobileNavOpen = useUiStore((s) => s.isMobileNavOpen);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);

  const logo = (
    <Link
      href="/"
      className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
    >
      <Waypoints className="text-primary size-5" strokeWidth={2.25} />
      <span>{siteConfig.name}</span>
    </Link>
  );

  const actions = (
    <div className="flex items-center gap-1.5">
      <ThemeToggle />

      <Sheet open={isMobileNavOpen} onOpenChange={setMobileNavOpen}>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
          onClick={() => setMobileNavOpen(true)}
        >
          <Menu className="size-5" />
        </Button>
        <SheetContent side="right" className="w-72">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 font-mono">
              <Waypoints className="text-primary size-4" />
              {siteConfig.name}
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-1 px-4 mt-6">
            {mainNav.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                disabled={item.disabled}
                asChild={!item.disabled}
                className="justify-start"
                onClick={() => setMobileNavOpen(false)}
              >
                {item.disabled ? (
                  <span>{item.title}</span>
                ) : (
                  <Link href={item.href}>{item.title}</Link>
                )}
              </Button>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );

  return (
    <Navbar logo={logo} items={mainNav as React.ComponentProps<typeof Navbar>["items"]} actions={actions} />
  );
}
