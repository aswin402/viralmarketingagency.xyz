import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid work email."),
  company: z.string().trim().min(2, "Please enter your company or domain.").max(140),
  website: z.string().trim().max(240).optional().default(""),
  budgetTier: z.string().trim().min(1, "Please select an estimated monthly budget."),
  focusAreas: z.array(z.string()).min(1, "Select at least one distribution goal."),
  notes: z
    .string()
    .trim()
    .min(15, "Share a brief sentence about your product and current acquisition channel.")
    .max(2500),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid submission fields.";
      return NextResponse.json(
        { error: firstError, issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const referenceId = `VMA-${Date.now().toString(36).toUpperCase()}`;

    // Structured log ready for webhook / CRM / email provider integration via env
    console.info("[viralmarketingagency.xyz] Audit inquiry received", {
      referenceId,
      company: parsed.data.company,
      budgetTier: parsed.data.budgetTier,
      focusAreas: parsed.data.focusAreas,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: `Brief received (${referenceId}). Our strategy desk responds within two business days.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to parse your brief payload. Please try again." },
      { status: 400 }
    );
  }
}
