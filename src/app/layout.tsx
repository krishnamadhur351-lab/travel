import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/UIProvider";
import { PublicShell } from "@/components/PublicShell";
import { NavigationProgress } from "@/components/NavigationProgress";
import { createClient } from "@/lib/supabase/server";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "TRAVELO | Flight Bookings, Cruises, Hotels & Visa Concierge",
  description:
    "Book domestic and international flights, luxury cruises, curated hotels, and seamless visa assistance with TRAVELO.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const [{ data: destinations }, { data: siteSettings }] = await Promise.all([
    supabase
      .from("destinations")
      .select("id, name, slug")
      .order("display_order", { ascending: true })
      .limit(12),
    supabase.from("site_settings").select("*").eq("id", "default").single(),
  ]);

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#182226]">
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <UIProvider destinations={destinations || []} siteSettings={siteSettings}>
          <PublicShell>{children}</PublicShell>
        </UIProvider>
      </body>
    </html>
  );
}
