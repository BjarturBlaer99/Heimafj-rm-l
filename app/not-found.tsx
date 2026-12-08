import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { AppFooter } from "@/components/app-footer";
import { BrandLogo } from "@/components/brand-mark";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Síðan fannst ekki" };

/* Replaces Next's English default 404. The same message is used by the iPhone
 * app's mobile/app/+not-found.tsx. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-ink">
      <header className="border-b border-line/10">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-5 px-5 py-5" aria-label="Aðalvalmynd">
          <Link href="/" className="focus-ring flex items-center gap-3 rounded" aria-label="Mín fjármál – forsíða"><BrandLogo height={42} /></Link>
          <Link href="/help" className="focus-ring rounded text-sm text-ink/70 hover:text-accent">Aðstoð</Link>
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-16">
        <p className="text-xs font-semibold tracking-[0.12em] text-ink/50">404</p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl">Síðan fannst ekki</h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-ink/65">Slóðin gæti verið röng eða síðan verið fjarlægð.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants({ size: "lg" })}>Fara á forsíðu <ArrowRightIcon size={16} aria-hidden="true" /></Link>
          <Link href="/dashboard" className={buttonVariants({ variant: "secondary", size: "lg" })}>Opna yfirlitið</Link>
        </div>
      </main>
      <AppFooter mode="auth" showProductLinks={false} />
    </div>
  );
}
