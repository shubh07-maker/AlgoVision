"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

export interface NavbarItem {
  title: string;
  href: string;
  disabled?: boolean;
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  items: NavbarItem[];
  actions?: React.ReactNode;
}

function Navbar({ className, logo, items, actions, ...props }: NavbarProps) {
  const pathname = usePathname();
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  return (
    <nav
      className={cn(
        "glassmorphism sticky top-0 z-40 w-full border-b border-border/60",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo Slot */}
        {logo && <div className="flex items-center shrink-0">{logo}</div>}

        {/* Sliding Links (Vercel Style) */}
        <div className="hidden items-center gap-1 md:flex relative h-full">
          {items.map((item, idx) => {
            const active = pathname === item.href;
            return (
              <div
                key={item.href}
                className="relative py-1 px-3"
                onMouseEnter={() => !item.disabled && setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Hover Indicator */}
                {hoveredIdx === idx && (
                  <motion.div
                    layoutId="navbar-hover"
                    className="bg-accent/60 absolute inset-0 rounded-md -z-10 dark:bg-accent/40"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}

                {/* Active Indicator */}
                {active && (
                  <motion.div
                    layoutId="navbar-active"
                    className="absolute bottom-[-10px] left-3 right-3 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}

                {item.disabled ? (
                  <span className="text-muted-foreground/60 cursor-not-allowed font-medium text-sm">
                    {item.title}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "text-muted-foreground hover:text-foreground transition-colors font-medium text-sm",
                      active && "text-foreground font-semibold"
                    )}
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Actions Slot (e.g. ThemeToggle, button, etc.) */}
        {actions && (
          <div className="flex items-center gap-2 shrink-0">{actions}</div>
        )}
      </div>
    </nav>
  );
}

export { Navbar };
