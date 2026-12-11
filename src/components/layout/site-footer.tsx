"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const payload = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        toast.error(payload.error ?? "Please enter a valid work email.");
      } else {
        toast.success(
          payload.message ?? "Subscribed to monthly distribution research notes."
        );
        setEmail("");
      }
    } catch {
      toast.error("Unable to reach the subscription desk right now.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="border-t border-border bg-obsidian text-obsidian-foreground">
      <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              className="group inline-flex w-fit items-center"
            >
              <BrandLogo surface="dark" size="lg" />
            </Link>
            <p className="max-w-md font-serif text-base leading-relaxed text-obsidian-muted">
              {siteConfig.description}
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-2 flex max-w-md flex-col gap-3"
              aria-label="Subscribe to distribution notes"
            >
              <label
                htmlFor="footer-newsletter-email"
                className="text-xs font-medium text-obsidian-foreground"
              >
                Monthly field notes on retention, seeding, and search capture
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-10 rounded-lg border-white/15 bg-obsidian-elevated text-obsidian-foreground placeholder:text-obsidian-muted/70 focus-visible:border-terracotta-dark"
                />
                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-10 shrink-0 rounded-lg bg-terracotta px-4 text-sm font-medium text-paper hover:bg-terracotta/90"
                >
                  {submitting ? "Saving..." : "Subscribe"}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7">
            {siteConfig.footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-obsidian-foreground">
                  {column.title}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-obsidian-muted transition-colors hover:text-obsidian-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-12 bg-white/12" />

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-obsidian-muted">
              {siteConfig.locations.join(" · ")} ·{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline decoration-terracotta-dark underline-offset-4 hover:text-obsidian-foreground"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="text-xs text-obsidian-muted/80">
              © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}). All rights reserved.
            </p>
          </div>
          <p className="font-sans text-2xl font-bold tracking-tight text-obsidian-foreground/20 sm:text-4xl">
            {siteConfig.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
