import Image from "next/image";
import { cn } from "@/lib/utils";

interface VisuaraLogoProps {
  className?: string;
  width?: number;
}

export function VisuaraLogo({ className, width = 168 }: VisuaraLogoProps) {
  return (
    <div className={cn("flex items-center", className)} style={{ width }}>
      <Image
        src="/visuara-logo.svg"
        alt="Visuara"
        width={width}
        height={Math.round((width * 52) / 232)}
        priority
        className="h-auto w-full"
      />
    </div>
  );
}
