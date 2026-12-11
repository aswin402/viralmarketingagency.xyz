import { NextResponse } from "next/server";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid email address." },
        { status: 400 }
      );
    }

    console.info("[viralmarketingagency.xyz] Journal subscriber added", {
      domain: parsed.data.email.split("@")[1],
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Subscribed. Expect one monthly research note with zero promotional noise.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription." },
      { status: 400 }
    );
  }
}
