import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Keep quick return visits in this browser; actions invalidate saved data.
    staleTimes: {
      dynamic: 30,
      static: 30
    },
    serverActions: {
      bodySizeLimit: "4mb"
    }
  },
  async redirects() {
    return [
      { source: "/yfirlit", destination: "/dashboard", permanent: false },
      { source: "/manudir", destination: "/monthly-overview", permanent: false },
      { source: "/tekjur", destination: "/income", permanent: false },
      { source: "/faerslur", destination: "/transactions", permanent: false },
      { source: "/utgjold", destination: "/expenses", permanent: false },
      { source: "/reikningar", destination: "/bills", permanent: false },
      { source: "/sparnadur", destination: "/savings-goals", permanent: false },
      { source: "/fasteignir", destination: "/dashboard", permanent: false },
      { source: "/real-estate", destination: "/dashboard", permanent: false },
      { source: "/markadir", destination: "/markets", permanent: false },
      { source: "/greining", destination: "/analytics", permanent: false },
      { source: "/stillingar", destination: "/settings", permanent: false }
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff"
          },
          {
            key: "X-Frame-Options",
            value: "DENY"
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin"
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "frame-ancestors 'none'",
              "object-src 'none'",
              "form-action 'self'",
              "img-src 'self' data: blob: https://*.tradingview.com",
              "font-src 'self'",
              "style-src 'self' 'unsafe-inline'",
              `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
              "frame-src 'self' https://s.tradingview.com https://www.tradingview.com https://*.tradingview.com https://www.tradingview-widget.com",
              "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.tradingview.com wss://*.tradingview.com"
            ].join("; ")
          }
        ]
      },
      {
        source: "/auth/callback",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" }
        ]
      }
    ];
  }
};

export default nextConfig;
