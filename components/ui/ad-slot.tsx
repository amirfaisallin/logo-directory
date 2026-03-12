interface AdSlotProps {
  variant?: "horizontal" | "vertical" | "square";
  className?: string;
}

export function AdSlot({ variant = "horizontal", className = "" }: AdSlotProps) {
  const sizeClasses = {
    horizontal: "h-20 sm:h-24 md:h-28",
    vertical: "h-48 sm:h-64 w-full md:w-48",
    square: "h-48 sm:h-64 w-full md:w-64 md:h-64",
  };

  return (
    <div
      className={`bg-secondary/50 border border-dashed border-border rounded-lg flex items-center justify-center ${sizeClasses[variant]} ${className}`}
      role="complementary"
      aria-label="Advertisement"
    >
      <div className="text-center px-4">
        <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
          Advertisement
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">Ad Space Available</p>
      </div>
    </div>
  );
}
