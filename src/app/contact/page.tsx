import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialReveal } from "@/components/motion/primitives";
import { ContactBriefForm } from "@/components/forms/contact-brief-form";

export const metadata: Metadata = {
  title: "Request a Distribution Audit",
  description:
    "Submit a short product brief to receive three tailored short-form video hooks, a sample micro-creator cohort, and a 90-day distribution architecture.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <EditorialReveal immediate className="flex flex-col gap-6 lg:col-span-5">
          <p className="text-xs font-medium text-terracotta">
            New Client Intake · 48-Hour Review
          </p>
          <h1 className="type-page-title text-foreground">
            Request a distribution audit.
          </h1>
          <p className="type-article-body text-muted-foreground">
            Share your URL and primary acquisition constraint. Within two business days we
            reply with three concrete short-form creative angles, a sample creator seeding
            tier breakdown, and an honest assessment of whether a 90-day sprint fits your
            unit economics.
          </p>

          <div className="mt-4 flex flex-col gap-5 border-t border-border pt-6 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Direct Desk</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 inline-block font-medium text-foreground underline decoration-terracotta underline-offset-4 hover:text-terracotta"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Research & Editorial Press</p>
              <a
                href={`mailto:${siteConfig.researchEmail}`}
                className="mt-1 inline-block font-medium text-foreground underline decoration-border underline-offset-4 hover:text-terracotta"
              >
                {siteConfig.researchEmail}
              </a>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Operating Hubs</p>
              <p className="mt-1 font-serif text-muted-foreground">
                {siteConfig.locations.join(" · ")}
              </p>
            </div>
          </div>
        </EditorialReveal>

        <EditorialReveal immediate delay={0.08} className="lg:col-span-7">
          <ContactBriefForm />
        </EditorialReveal>
      </div>
    </div>
  );
}
