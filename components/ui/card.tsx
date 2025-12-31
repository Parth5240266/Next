import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export function Card({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "card w-full rounded-2xl p-5 transition-shadow hover:shadow-xl",
        className
      )}
      {...props}
    />
  );
}

