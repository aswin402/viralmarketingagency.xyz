import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy practices and data handling standards for ${siteConfig.domain}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-[740px] px-6 py-16 md:py-24">
      <p className="text-xs font-medium text-terracotta">Legal · Updated December 2026</p>
      <h1 className="type-page-title mt-3 text-foreground">Privacy Policy</h1>

      <div className="editorial-prose mt-10">
        <p>
          {siteConfig.name} ({siteConfig.domain}) collects only the information you
          deliberately submit through our audit intake form or monthly research dispatch
          signup.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Brief submissions:</strong> Name, work email, company name, website
            URL, selected distribution goals, and project notes submitted voluntarily via
            the contact page.
          </li>
          <li>
            <strong>Research newsletter:</strong> Email address submitted via the footer
            subscription bar.
          </li>
          <li>
            <strong>Interactive calculators:</strong> All K-factor and creator seeding
            calculations run locally in your browser; slider inputs are not transmitted or
            stored on our servers.
          </li>
        </ul>

        <h2>How we use submitted data</h2>
        <p>
          We use submitted details strictly to evaluate prospective agency engagements,
          respond to editorial inquiries, or deliver our monthly research note. We do not
          sell, broker, or rent contact records to third-party data networks.
        </p>

        <h2>Data requests & deletion</h2>
        <p>
          To inspect, correct, or permanently delete any inquiry record associated with
          your email address, write directly to{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </div>
    </article>
  );
}
