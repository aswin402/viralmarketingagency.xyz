"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[viralmarketingagency.xyz] Runtime boundary error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-[740px] flex-col items-start gap-6 px-6 py-28">
      <p className="text-xs font-medium text-terracotta">Application Error</p>
      <h1 className="type-page-title text-foreground">
        Something interrupted this view.
      </h1>
      <p className="type-article-body text-muted-foreground">
        An unexpected error occurred while rendering this page. You can try loading it
        again below.
      </p>
      <Button
        size="lg"
        onClick={reset}
        className="rounded-lg bg-obsidian text-obsidian-foreground hover:bg-obsidian-elevated"
      >
        Reload view
      </Button>
    </div>
  );
}
