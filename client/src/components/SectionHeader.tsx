import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  align = "left", 
  className,
  dark = false 
}: SectionHeaderProps) {
  return (
    <div className={cn(
      "mb-12",
      align === "center" ? "text-center" : "text-left",
      className
    )}>
      <div className={cn(
        "flex items-center gap-4 mb-2",
        align === "center" && "justify-center"
      )}>
        {align === "left" && (
          <div className="w-1 h-10 bg-[#0066CC]" />
        )}
        <div>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold uppercase tracking-tight",
            dark ? "text-white" : "text-[#1A1A2E]"
          )}>
            {title}
          </h2>
          {subtitle && (
            <p className={cn(
              "text-lg font-medium mt-1",
              dark ? "text-[#0066CC]" : "text-[#0066CC]"
            )}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className={cn(
        "h-1 w-full bg-[#0066CC] mt-4 max-w-[100px]",
        align === "center" && "mx-auto"
      )} />
    </div>
  );
}
