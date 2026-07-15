import Image from "next/image";
import { cn } from "@/lib/utils";

export function Avatar({
  src,
  name,
  size = "md",
  className,
}: {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = { sm: 32, md: 40, lg: 56, xl: 80 };
  const px = sizes[size];
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={px}
        height={px}
        className={cn("rounded-full object-cover", className)}
        style={{ width: px, height: px }}
        unoptimized
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-editorial-accent/20 text-editorial-accent flex items-center justify-center font-medium",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        size === "lg" && "text-lg",
        size === "xl" && "text-2xl",
        className
      )}
      style={{ width: px, height: px }}
    >
      {initials}
    </div>
  );
}
