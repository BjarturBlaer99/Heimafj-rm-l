import Image from "next/image";
import { cn } from "@/lib/utils";

/* Logo assets in public/brand/ are generated from the owner's logo. The "-dark"
 * files swap the charcoal outline, pen and wordmark for light ink so they stay
 * visible on the dark theme; marks on the notebook's paper are unchanged. */
const LOGO_RATIO = 666 / 202;

/* The notebook icon on its own, for tight spaces. Decorative: pair it with a label. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-flex h-8 w-8 shrink-0", className)}>
      <Image src="/brand/icon.png" alt="" fill sizes="64px" unoptimized className="object-contain dark:hidden" />
      <Image src="/brand/icon-dark.png" alt="" fill sizes="64px" unoptimized className="hidden object-contain dark:block" />
    </span>
  );
}

/* The full logo: notebook and the handwritten "Mín fjármál" wordmark. */
export function BrandLogo({ height = 36, className }: { height?: number; className?: string }) {
  const width = Math.round(height * LOGO_RATIO);
  return (
    <>
      <Image src="/brand/logo.png" alt="Mín fjármál" width={width} height={height} unoptimized priority className={cn("shrink-0 dark:hidden", className)} style={{ height, width: "auto" }} />
      <Image src="/brand/logo-dark.png" alt="Mín fjármál" width={width} height={height} unoptimized priority className={cn("hidden shrink-0 dark:block", className)} style={{ height, width: "auto" }} />
    </>
  );
}
