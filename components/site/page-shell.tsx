import { cn } from "@/lib/utils";

interface PageShellProps {
  eyebrow?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function PageShell({
  eyebrow,
  title,
  description,
  children,
  actions,
  className,
}: PageShellProps) {
  return (
    <div className={cn("mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8", className)}>
      <section className="surface-strong overflow-hidden rounded-[2rem] p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            {eyebrow ? (
              <p className="eyebrow text-xs font-semibold text-ink-soft">{eyebrow}</p>
            ) : null}
            <div className="space-y-3">
              <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                {title}
              </h1>
              <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
                {description}
              </p>
            </div>
          </div>
          {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
        </div>
      </section>
      {children}
    </div>
  );
}
