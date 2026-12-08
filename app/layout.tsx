import type { Metadata, Viewport } from "next";
import { ScrollReveals } from "@/components/scroll-reveals";
import { ActionFeedbackProvider } from "@/components/action-feedback";
import "./globals.css";

const description = "Tekjur, útgjöld, reikningar og sparnaður á einum stað.";

export const metadata: Metadata = {
  title: { default: "Mín fjármál", template: "%s | Mín fjármál" },
  description,
  applicationName: "Mín fjármál",
  openGraph: { type: "website", locale: "is_IS", siteName: "Mín fjármál", title: "Mín fjármál", description },
  twitter: { card: "summary_large_image", title: "Mín fjármál", description }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1521" }
  ]
};

const themeScript = `
(() => {
  const storageKey = "finance-theme-metallic";
  const stored = window.localStorage.getItem(storageKey);
  const theme = stored === "dark" || stored === "light" ? stored : "light";
  document.documentElement.classList.toggle("dark", theme === "dark");
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="is" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ActionFeedbackProvider>{children}</ActionFeedbackProvider>
        <ScrollReveals />
      </body>
    </html>
  );
}
