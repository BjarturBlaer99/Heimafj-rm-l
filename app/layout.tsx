import type { Metadata, Viewport } from "next";
import { ScrollReveals } from "@/components/scroll-reveals";
import { ActionFeedbackProvider } from "@/components/action-feedback";
import "./globals.css";

const description = "Tekjur, útgjöld, reikningar og sparnaður á einum stað.";

export const metadata: Metadata = {
  title: { default: "Aurvit", template: "%s | Aurvit" },
  description,
  applicationName: "Aurvit",
  openGraph: { type: "website", locale: "is_IS", siteName: "Aurvit", title: "Aurvit", description },
  twitter: { card: "summary_large_image", title: "Aurvit", description }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#181115" }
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
