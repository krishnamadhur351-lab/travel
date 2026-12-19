import type { Metadata } from "next";
import { Poppins, Italianno } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/UIProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { createClient } from "@/lib/supabase/server";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const italianno = Italianno({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italianno",
});

export const metadata: Metadata = {
  title: "TravelCults | Best Places to Visit, Holiday Packages, Visa & Cruises",
  description:
    "Explore curated domestic and international holiday packages, luxury cruises, hotels, and hassle-free visa services with TravelCults.",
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
      className={`${poppins.variable} ${italianno.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1a1a1a]">
        <UIProvider destinations={destinations || []}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWidgets />
        </UIProvider>
      </body>
    </html>
  );
}
