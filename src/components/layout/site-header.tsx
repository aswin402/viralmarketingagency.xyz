"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 md:px-12 lg:px-16">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="group flex items-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo surface="light" size="md" />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm transition-colors hover:text-foreground",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-terracotta"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href={siteConfig.primaryCta.href} />}
            className="rounded-lg bg-obsidian px-4 text-sm font-medium text-obsidian-foreground hover:bg-obsidian-elevated"
          >
            {siteConfig.primaryCta.label}
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>

        <div className="flex items-center md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="bg-background px-6 py-8">
              <SheetHeader className="p-0 text-left">
                <SheetTitle className="text-base font-semibold tracking-tight">
                  <BrandLogo surface="light" size="sm" />
                </SheetTitle>
                <SheetDescription className="font-serif text-sm text-muted-foreground">
                  {siteConfig.tagline}
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="mt-8 flex flex-col gap-1 border-t border-border pt-6"
              >
                {siteConfig.navigation.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-3 text-base transition-colors",
                        isActive
                          ? "bg-stone font-medium text-foreground"
                          : "text-muted-foreground hover:bg-stone/60 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="mt-6 pt-4 border-t border-border">
                  <Button
                    size="lg"
                    nativeButton={false}
                    render={
                      <Link
                        href={siteConfig.primaryCta.href}
                        onClick={() => setOpen(false)}
                      />
                    }
                    className="w-full rounded-lg bg-obsidian text-obsidian-foreground hover:bg-obsidian-elevated"
                  >
                    {siteConfig.primaryCta.label}
                    <ArrowUpRight data-icon="inline-end" />
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
