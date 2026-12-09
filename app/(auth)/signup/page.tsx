import { AuthForm } from "@/components/auth-form";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { signOutForSignupAction } from "@/lib/auth-actions";
import { createClient } from "@/lib/supabase/server";
import { getPrivacyDeployment, privacyContact } from "@/lib/privacy-config";

export const dynamic = "force-dynamic";

export const metadata = { title: "Stofna aðgang" };

export default async function SignupPage() {
  // Public pages such as /demo always offer "Stofna aðgang". A browser that is
  // still signed in must see that here instead of being sent into the account.
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) return <div className="space-y-6">
    <h1 className="font-serif text-4xl">Þú ert þegar með aðgang</h1>
    <p className="text-sm leading-7 text-ink/70">{data.user.email ? <>Þessi vafri er innskráður sem <strong className="break-all font-semibold text-ink">{data.user.email}</strong>. </> : null}Til að stofna annan aðgang þarftu fyrst að skrá þig út.</p>
    <div className="flex flex-wrap gap-3">
      <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>Opna yfirlitið</Link>
      <form action={signOutForSignupAction}><button type="submit" className={buttonVariants({ variant: "secondary", size: "lg" })}>Skrá út</button></form>
    </div>
  </div>;
  if (!getPrivacyDeployment().registrationOpen) return <div className="space-y-6">
    <h1 className="font-serif text-4xl">Nýskráning opnar síðar</h1>
    <p className="text-sm leading-7 text-ink/70">Á meðan geturðu skoðað sýnigögnin, eða skráð þig inn ef þú ert með aðgang.</p>
    <div className="flex flex-wrap gap-4 text-sm font-medium text-accent"><Link href="/demo" className="focus-ring rounded underline underline-offset-4">Skoða sýnigögn</Link><Link href="/login" className="focus-ring rounded underline underline-offset-4">Innskráning</Link></div>
    <p className="text-sm leading-7 text-ink/70">Fyrirspurnir: <a href={`mailto:${privacyContact.email}`} className="break-all text-accent underline underline-offset-4">{privacyContact.email}</a>.</p>
    <Link href="/privacy" className="focus-ring inline-block text-sm text-accent underline underline-offset-4">Persónuverndarstefna</Link>
  </div>;
  return <AuthForm mode="signup" />;
}
