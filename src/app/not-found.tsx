import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[740px] flex-col items-start gap-6 px-6 py-28 md:py-36">
      <p className="text-xs font-medium text-terracotta">Error 404</p>
      <h1 className="type-page-title text-foreground">
        This page does not exist.
      </h1>
      <p className="type-article-body text-muted-foreground">
        The report, service, or dossier you requested may have moved. Browse our editorial
        journal or return to the homepage index.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button
          size="lg"
          nativeButton={false}
          render={<Link href="/" />}
          className="rounded-lg bg-obsidian text-obsidian-foreground hover:bg-obsidian-elevated"
        >
          <ArrowLeft data-icon="inline-start" />
          Back to homepage
        </Button>
        <Button
          size="lg"
          variant="outline"
          nativeButton={false}
          render={<Link href="/blog" />}
          className="rounded-lg border-border"
        >
          Explore journal
        </Button>
      </div>
    </div>
  );
}
