"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const FOCUS_OPTIONS = [
  "Short-Form Video",
  "Creator Seeding",
  "Spark & Partnership Ads",
  "Product Launch Wave",
  "Social Search & GEO",
] as const;

const BUDGET_OPTIONS = [
  "$12k–$20k / mo (Distribution Sprint)",
  "$20k–$35k / mo (Full Cascade Retainer)",
  "$38k+ fixed (6-Week Launch System)",
  "Exploring scope & benchmarks",
] as const;

export function ContactBriefForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [budgetTier, setBudgetTier] = React.useState<string>(BUDGET_OPTIONS[0]);
  const [focusAreas, setFocusAreas] = React.useState<string[]>(["Short-Form Video", "Creator Seeding"]);
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [confirmation, setConfirmation] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setConfirmation(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          website,
          budgetTier,
          focusAreas,
          notes,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        issues?: Record<string, string[]>;
      };

      if (!response.ok) {
        if (payload.issues) setFieldErrors(payload.issues);
        toast.error(payload.error ?? "Please review the highlighted fields.");
        return;
      }

      const msg = payload.message ?? "Brief submitted successfully.";
      setConfirmation(msg);
      toast.success(msg);
      setName("");
      setEmail("");
      setCompany("");
      setWebsite("");
      setNotes("");
    } catch {
      toast.error("Network error sending your brief. Please email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:p-10"
      noValidate
    >
      {confirmation ? (
        <Alert className="mb-8 border-terracotta/40 bg-terracotta-soft/50 text-foreground">
          <CheckCircle2 className="text-terracotta" />
          <AlertTitle>Distribution brief logged</AlertTitle>
          <AlertDescription className="font-serif text-sm text-foreground">
            {confirmation}
          </AlertDescription>
        </Alert>
      ) : null}

      <FieldGroup className="gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(fieldErrors.name) || undefined}>
            <FieldLabel htmlFor="brief-name">Full name</FieldLabel>
            <Input
              id="brief-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jordan Patel"
              aria-invalid={Boolean(fieldErrors.name) || undefined}
              className="h-10 bg-background"
            />
            {fieldErrors.name ? (
              <FieldError>{fieldErrors.name[0]}</FieldError>
            ) : null}
          </Field>

          <Field data-invalid={Boolean(fieldErrors.email) || undefined}>
            <FieldLabel htmlFor="brief-email">Work email</FieldLabel>
            <Input
              id="brief-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jordan@company.com"
              aria-invalid={Boolean(fieldErrors.email) || undefined}
              className="h-10 bg-background"
            />
            {fieldErrors.email ? (
              <FieldError>{fieldErrors.email[0]}</FieldError>
            ) : null}
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(fieldErrors.company) || undefined}>
            <FieldLabel htmlFor="brief-company">Brand or company</FieldLabel>
            <Input
              id="brief-company"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Goods"
              aria-invalid={Boolean(fieldErrors.company) || undefined}
              className="h-10 bg-background"
            />
            {fieldErrors.company ? (
              <FieldError>{fieldErrors.company[0]}</FieldError>
            ) : null}
          </Field>

          <Field>
            <FieldLabel htmlFor="brief-website">Website or App Store URL</FieldLabel>
            <Input
              id="brief-website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://yourbrand.com"
              className="h-10 bg-background"
            />
          </Field>
        </div>

        <Field data-invalid={Boolean(fieldErrors.focusAreas) || undefined}>
          <FieldLabel>Primary distribution objectives</FieldLabel>
          <FieldDescription>
            Select every capability relevant to the next 90 days.
          </FieldDescription>
          <ToggleGroup
            multiple
            value={focusAreas}
            onValueChange={(next) => setFocusAreas(next)}
            variant="outline"
            className="flex flex-wrap gap-2 pt-1"
          >
            {FOCUS_OPTIONS.map((option) => (
              <ToggleGroupItem
                key={option}
                value={option}
                className="rounded-lg border-border bg-background px-3.5 py-2 text-xs font-medium data-[pressed]:border-obsidian data-[pressed]:bg-obsidian data-[pressed]:text-obsidian-foreground"
              >
                {option}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {fieldErrors.focusAreas ? (
            <FieldError>{fieldErrors.focusAreas[0]}</FieldError>
          ) : null}
        </Field>

        <Field data-invalid={Boolean(fieldErrors.budgetTier) || undefined}>
          <FieldLabel htmlFor="brief-budget">Target engagement tier</FieldLabel>
          <Select
            value={budgetTier}
            onValueChange={(val) => {
              if (val) setBudgetTier(val);
            }}
          >
            <SelectTrigger id="brief-budget" className="h-10 w-full bg-background">
              <SelectValue placeholder="Choose a tier" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {BUDGET_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <Field data-invalid={Boolean(fieldErrors.notes) || undefined}>
          <FieldLabel htmlFor="brief-notes">Product context & acquisition goals</FieldLabel>
          <Textarea
            id="brief-notes"
            required
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Briefly describe what you sell, your current monthly acquisition bottleneck, and any upcoming launch windows."
            aria-invalid={Boolean(fieldErrors.notes) || undefined}
            className="bg-background"
          />
          {fieldErrors.notes ? (
            <FieldError>{fieldErrors.notes[0]}</FieldError>
          ) : null}
        </Field>

        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-serif text-xs text-muted-foreground">
            Reviewed directly by senior partners. No automated sales sequences.
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="h-11 rounded-lg bg-obsidian px-6 text-sm font-medium text-obsidian-foreground hover:bg-obsidian-elevated"
          >
            {submitting ? "Submitting brief..." : "Request growth audit"}
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
