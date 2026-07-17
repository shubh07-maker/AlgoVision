"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export interface SidebarItem {
  title: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
  shortcut?: string;
  badge?: string;
}

export interface SidebarGroup {
  label?: string;
  items: SidebarItem[];
}

export interface SidebarProps
  extends React.ComponentPropsWithoutRef<typeof motion.div> {
  groups: SidebarGroup[];
  footerContent?: React.ReactNode;
}

function Sidebar({ className, groups, footerContent, ...props }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <motion.div
      layout
      className={cn(
        "border-r border-border/60 bg-card/10 flex flex-col h-full overflow-hidden shrink-0 select-none transition-colors duration-300",
        className
      )}
      animate={{ width: collapsed ? 56 : 240 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      {...props}
    >
      {/* Sidebar Items Content */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {groups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1.5">
            {group.label && !collapsed && (
              <motion.h4
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60"
              >
                {group.label}
              </motion.h4>
            )}

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                const linkContent = (
                  <div
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all group cursor-pointer relative",
                      active
                        ? "bg-primary/10 text-primary dark:bg-primary/20"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    )}
                  >
                    {/* Active side-border glow typical of Linear */}
                    {active && (
                      <motion.div
                        layoutId="active-sidebar-border"
                        className="absolute left-0 top-1 bottom-1 w-0.75 rounded-r bg-primary"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}

                    <Icon className={cn("size-4.5 shrink-0", active ? "text-primary" : "text-muted-foreground/80 group-hover:text-foreground")} />

                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="truncate flex-1"
                      >
                        {item.title}
                      </motion.span>
                    )}

                    {!collapsed && item.badge && (
                      <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-mono text-primary font-bold">
                        {item.badge}
                      </span>
                    )}

                    {!collapsed && item.shortcut && (
                      <kbd className="ml-auto pointer-events-none hidden items-center gap-0.5 rounded border border-border/60 bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 sm:flex">
                        {item.shortcut}
                      </kbd>
                    )}
                  </div>
                );

                if (collapsed) {
                  return (
                    <Tooltip key={item.href} delayDuration={100}>
                      <TooltipTrigger asChild>
                        {item.disabled ? (
                          <div className="opacity-50 cursor-not-allowed">{linkContent}</div>
                        ) : (
                          <Link href={item.href}>{linkContent}</Link>
                        )}
                      </TooltipTrigger>
                      <TooltipContent side="right" className="flex items-center gap-1.5">
                        <span className="font-medium">{item.title}</span>
                        {item.shortcut && (
                          <kbd className="pointer-events-none rounded border border-zinc-700 bg-zinc-800 px-1 font-mono text-[9px] font-semibold text-zinc-400">
                            {item.shortcut}
                          </kbd>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  );
                }

                return item.disabled ? (
                  <div key={item.href} className="opacity-50 cursor-not-allowed">
                    {linkContent}
                  </div>
                ) : (
                  <Link key={item.href} href={item.href}>
                    {linkContent}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Footer Context */}
      {footerContent && !collapsed && (
        <div className="px-6 py-2 border-t border-border/40">
          {footerContent}
        </div>
      )}

      {/* Collapse Action Button */}
      <div className="p-3 border-t border-border/40 flex justify-end">
        <Button
          variant="ghost"
          size="icon"
          className="size-7.5"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </Button>
      </div>
    </motion.div>
  );
}

export { Sidebar };
