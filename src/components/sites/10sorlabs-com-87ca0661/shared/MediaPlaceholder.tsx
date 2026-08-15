import { cn } from "@/lib/utils";

interface MediaPlaceholderProps {
  className?: string;
  description: string;
}

export function MediaPlaceholder({
  className,
  description,
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder for ${description}`}
      className={cn(
        "flex select-none items-center justify-center overflow-hidden bg-black px-3 text-center text-[11px] leading-[1.35] font-semibold tracking-[0.14em] text-white",
        className,
      )}
    >
      <span aria-hidden="true">PUT IMAGE HERE</span>
    </div>
  );
}
