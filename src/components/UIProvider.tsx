"use client";

import React, { createContext, useContext, useState } from "react";
import { EnquiryModal } from "./EnquiryModal";
import { FeedbackModal } from "./FeedbackModal";
import type { SiteSettings } from "@/lib/types";

interface NavDestination {
  id: string;
  name: string;
  slug: string;
}

interface EnquiryDefaults {
  enquiryType?: string;
  referenceTitle?: string;
  destination?: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  id: "default",
  phone_number: "+918800637890",
  whatsapp_url: "https://wa.me/918800637890",
  facebook_url: "https://facebook.com",
  instagram_url: "https://instagram.com",
  youtube_url: "https://youtube.com",
  x_url: "https://x.com",
  linkedin_url: "https://linkedin.com",
};

interface UIContextType {
  destinations: NavDestination[];
  siteSettings: SiteSettings;
  openEnquiry: (defaults?: EnquiryDefaults) => void;
  openFeedback: () => void;
}

const UIContext = createContext<UIContextType>({
  destinations: [],
  siteSettings: DEFAULT_SETTINGS,
  openEnquiry: () => {},
  openFeedback: () => {},
});

export function useUI() {
  return useContext(UIContext);
}

export function UIProvider({
  children,
  destinations,
  siteSettings,
}: {
  children: React.ReactNode;
  destinations: NavDestination[];
  siteSettings?: SiteSettings | null;
}) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDefaults, setEnquiryDefaults] = useState<EnquiryDefaults>({});
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const openEnquiry = (defaults?: EnquiryDefaults) => {
    setEnquiryDefaults(defaults || {});
    setEnquiryOpen(true);
  };

  const openFeedback = () => {
    setFeedbackOpen(true);
  };

  return (
    <UIContext.Provider
      value={{
        destinations,
        siteSettings: siteSettings || DEFAULT_SETTINGS,
        openEnquiry,
        openFeedback,
      }}
    >
      {children}
      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        destinations={destinations}
        defaults={enquiryDefaults}
      />
      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
      />
    </UIContext.Provider>
  );
}
