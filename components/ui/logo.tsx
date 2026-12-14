import Image from "next/image";
import icon from "@/app/icon.svg";

/** The "JE" mark. app/icon.svg is the single source for it. */
export function Logo({ className }: { className?: string }) {
  return <Image src={icon} alt="" unoptimized className={className} />;
}
