import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/UIProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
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
  title: "TRAVELO | Bespoke Holidays, Cruises, Hotels & Visa Concierge",
  description:
    "Discover handcrafted domestic and international journeys, luxury stays, cruises, and seamless visa assistance with TRAVELO.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: destinations } = await supabase
    .from("destinations")
    .select("id, name, slug")
    .order("display_order", { ascending: true })
    .limit(12);

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#182226]">
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <UIProvider destinations={destinations || []}>
          <Navbar />
          <main className="animate-page-in flex-1">{children}</main>
          <Footer />
          <FloatingWidgets />
        </UIProvider>
      </body>
    </html>
  );
}
