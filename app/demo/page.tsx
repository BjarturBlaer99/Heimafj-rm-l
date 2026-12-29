import type { Metadata } from "next";
import { Suspense } from "react";
import { DemoApp } from "@/components/demo-app";
import { DataSectionLoading } from "@/components/data-section-loading";
import { MarketDataSection } from "@/components/market-data-section";
import { getMarketSnapshot } from "@/lib/market-data";
import { publicSiteOrigin } from "@/lib/public-site";

export const metadata: Metadata = {
  title: "Sýningarútgáfa",
  description: "Prófaðu Aurvit með sýnigögnum, án innskráningar.",
  alternates: { canonical: `${publicSiteOrigin()}/demo` }
};

export default async function DemoPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const marketData = getMarketSnapshot();
  const { view } = await searchParams;
  const initialView = view === "markets" || view === "transactions" || view === "bills" || view === "savings" || view === "analytics" ? view : "overview";
  return <DemoApp
    key={initialView}
    initialView={initialView}
    marketSummary={<Suspense fallback={<DataSectionLoading label="Sæki markaðsgögn…" />}><MarketDataSection data={marketData} compact detailsHref="/demo?view=markets" /></Suspense>}
    marketContent={<Suspense fallback={<DataSectionLoading label="Sæki markaðsgögn…" />}><MarketDataSection data={marketData} /></Suspense>}
  />;
}
