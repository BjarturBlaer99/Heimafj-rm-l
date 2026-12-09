import { AuthForm } from "@/components/auth-form";

export const metadata = { title: "Innskráning" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const initialError =
    params.error === "invalid_auth_link"
      ? "Tengillinn er útrunninn. Veldu „Gleymt lykilorð?“ til að fá nýjan."
      : undefined;

  return <AuthForm mode="login" initialError={initialError} />;
}
