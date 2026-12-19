"use client";

import React, { createContext, useContext, useState } from "react";
import { EnquiryModal } from "./EnquiryModal";
import { FeedbackModal } from "./FeedbackModal";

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

interface UIContextType {
  destinations: NavDestination[];
  openEnquiry: (defaults?: EnquiryDefaults) => void;
  openFeedback: () => void;
}

const UIContext = createContext<UIContextType>({
  destinations: [],
  openEnquiry: () => {},
  openFeedback: () => {},
});

export function useUI() {
  return useContext(UIContext);
}

export function UIProvider({
  children,
  destinations,
}: {
  children: React.ReactNode;
  destinations: NavDestination[];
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
    <UIContext.Provider value={{ destinations, openEnquiry, openFeedback }}>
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
