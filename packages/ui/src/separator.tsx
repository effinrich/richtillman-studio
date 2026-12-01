import { cn } from "./cn"

export type SeparatorProps = {
  className?: string
  orientation?: "Horizontal" | "Vertical"
}

export function Separator({ className, orientation = "Horizontal" }: SeparatorProps) {
  if (orientation === "Vertical") {
    return <div aria-hidden className={cn("h-full w-px shrink-0 bg-border", className)} />
  }

  return <hr className={cn("h-px w-full shrink-0 border-0 bg-border", className)} />
}
