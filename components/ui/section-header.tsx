import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ title, subtitle, align = "center", className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 space-y-4", align === "center" && "text-center", className)}>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mx-auto max-w-[700px] text-lg text-muted-foreground", align === "left" && "mx-0")}>
          {subtitle}
        </p>
      )}
      <div className={cn("h-1 w-12 rounded-full bg-primary mt-6", align === "center" && "mx-auto")} />
    </div>
  );
}
