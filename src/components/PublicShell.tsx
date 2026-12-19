"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingWidgets } from "./FloatingWidgets";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main className="min-h-screen flex-1">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="animate-page-in flex-1">{children}</main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
