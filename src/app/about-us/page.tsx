import Link from "next/link";
import { ShieldCheck, Globe, Headphones, Award } from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="pt-16">
      <div className="bg-[#0017b5] py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="font-script text-4xl text-[#fc893b]">About Us</span>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
            We Help You Planning Your Journey
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85">
            TravelCults is a full-service travel agency crafting bespoke
            holidays, honeymoons, cruises, hotel stays, and global visa
            solutions from New Delhi and Hanoi.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, title: "10+ Years Experience", desc: "Trusted by thousands of families and corporate travelers." },
            { icon: Globe, title: "50+ Destinations", desc: "Domestic favorites and international dream getaways." },
            { icon: ShieldCheck, title: "100% Transparent", desc: "Best price guarantee with clear inclusions." },
            { icon: Headphones, title: "24/7 Concierge", desc: "Dedicated travel support before and during your trip." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-xs"
              >
                <Icon className="mx-auto h-8 w-8 text-[#0017b5]" />
                <h2 className="mt-3 font-bold text-[#1a1a1a]">{item.title}</h2>
                <p className="mt-1 text-xs text-gray-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/packages"
            className="rounded-full bg-[#fc893b] px-8 py-3 text-sm font-semibold text-white hover:bg-[#e57326]"
          >
            Explore Holiday Packages
          </Link>
        </div>
      </div>
    </div>
  );
}
