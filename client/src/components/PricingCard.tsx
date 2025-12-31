import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Check, Shield, Star, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  title: string;
  subtitle: string;
  price: string;
  pricePerSqm: string;
  features: string[];
  icon: "home" | "star" | "shield";
  recommended?: boolean;
  variant?: "default" | "dark";
}

export function PricingCard({
  title,
  subtitle,
  price,
  pricePerSqm,
  features,
  icon,
  recommended = false,
  variant = "default",
}: PricingCardProps) {
  const Icon = icon === "home" ? Home : icon === "star" ? Star : Shield;

  return (
    <Card 
      className={cn(
        "relative flex flex-col h-full transition-all duration-300 hover:-translate-y-2 border-2",
        variant === "dark" 
          ? "bg-[#1A1A2E] border-[#0066CC] text-white" 
          : "bg-white border-gray-200 hover:border-[#0066CC]/50",
        recommended && "ring-4 ring-[#0066CC]/20 shadow-xl scale-105 z-10"
      )}
    >
      {recommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#0066CC] text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
          Recomendado
        </div>
      )}

      <CardHeader className="text-center pb-2 pt-8">
        <div className={cn(
          "mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 border-2",
          variant === "dark" 
            ? "bg-[#0066CC]/10 border-[#0066CC] text-[#0066CC]" 
            : "bg-[#0066CC]/10 border-[#0066CC] text-[#0066CC]"
        )}>
          <Icon size={32} />
        </div>
        <h3 className={cn(
          "text-xl font-bold uppercase tracking-wide",
          variant === "dark" ? "text-[#0066CC]" : "text-[#0066CC]"
        )}>
          {title}
        </h3>
        <p className={cn(
          "text-sm font-medium uppercase",
          variant === "dark" ? "text-gray-400" : "text-gray-500"
        )}>
          {subtitle}
        </p>
      </CardHeader>

      <CardContent className="text-center flex-1">
        <div className="mb-6">
          <div className={cn(
            "text-4xl font-bold mb-1",
            variant === "dark" ? "text-white" : "text-[#1A1A2E]"
          )}>
            {price}
          </div>
          <div className={cn(
            "text-sm pb-4 border-b",
            variant === "dark" ? "text-gray-400 border-gray-700" : "text-gray-500 border-gray-200"
          )}>
            {pricePerSqm}
          </div>
        </div>

        <ul className="space-y-3 text-left">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#0066CC] shrink-0 mt-0.5" />
              <span className={cn(
                "text-sm",
                variant === "dark" ? "text-gray-300" : "text-gray-600",
                feature.includes("<strong>") && "font-bold"
              )}
              dangerouslySetInnerHTML={{ __html: feature }}
              />
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="pt-4 pb-8">
        <Button 
          className={cn(
            "w-full font-bold uppercase tracking-wide h-12",
            variant === "dark" 
              ? "bg-[#0066CC] hover:bg-[#0055AA] text-white" 
              : "bg-[#1A1A2E] hover:bg-[#2A2A4E] text-white"
          )}
        >
          Selecionar Opção
        </Button>
      </CardFooter>
    </Card>
  );
}
