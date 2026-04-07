"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="flex items-center gap-1 rounded-full border border-border/70 bg-panel/80 p-1 shadow-[var(--shadow-card)]">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn("h-9 w-9 rounded-full", !isDark && "bg-panel-strong text-foreground")}
        onClick={() => setTheme("light")}
        aria-label="Switch to light mode"
      >
        <SunMedium className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn("h-9 w-9 rounded-full", isDark && "bg-panel-strong text-foreground")}
        onClick={() => setTheme("dark")}
        aria-label="Switch to dark mode"
      >
        <MoonStar className="h-4 w-4" />
      </Button>
    </div>
  );
}
