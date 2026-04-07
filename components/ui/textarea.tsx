import * as React from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-28 w-full rounded-[1.5rem] border border-border bg-background px-4 py-3 text-sm text-foreground shadow-[var(--shadow-card)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/50",
        className,
      )}
      {...props}
    />
  );
}
