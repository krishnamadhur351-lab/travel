"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  MessageSquare,
  Package as PackageIcon,
  MapPin,
  Star,
  Mail,
  Trash2,
  Plus,
  CheckCircle2,
  Pencil,
  Save,
  X,
  Users,
  ShieldBan,
  ShieldCheck,
  Ship,
  Building2,
  Globe,
  BookOpen,
  LayoutDashboard,
  ExternalLink,
  Menu,
  KeyRound,
  Plane,
  Share2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { MediaUploadInput } from "@/components/MediaUploadInput";
import type {
  BlogPost,
  Cruise,
  Destination,
  Enquiry,
  Hotel,
  Testimonial,
  TravelPackage,
  UserProfile,
  Visa,
  Flight,
  SiteSettings,
} from "@/lib/types";

interface Subscriber {
  id: string;
  email: string;
  created_at: string;
}

type TabId =
  | "overview"
  | "enquiries"
  | "packages"
  | "destinations"
  | "cruises"
  | "hotels"
  | "visas"
  | "blogs"
  | "testimonials"
  | "users"
  | "newsletter"
  | "flights"
  | "social"
  | "security";

export function AdminDashboardClient({
  userEmail,
  initialEnquiries,
  initialPackages,
  initialDestinations,
  initialCruises,
  initialHotels,
  initialVisas,
  initialBlogs,
  initialTestimonials,
  initialSubscribers,
  initialUsers,
  initialFlights,
  initialSiteSettings,
}: {
  userEmail: string;
  initialEnquiries: Enquiry[];
  initialPackages: TravelPackage[];
  initialDestinations: Destination[];
  initialCruises: Cruise[];
  initialHotels: Hotel[];
  initialVisas: Visa[];
  initialBlogs: BlogPost[];
  initialTestimonials: Testimonial[];
  initialSubscribers: Subscriber[];
  initialUsers: UserProfile[];
  initialFlights: Flight[];
  initialSiteSettings: SiteSettings | null;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [tab, setTab] = useState<TabId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [packages, setPackages] = useState(initialPackages);
  const [destinations, setDestinations] = useState(initialDestinations);
  const [cruises, setCruises] = useState(initialCruises);
  const [hotels, setHotels] = useState(initialHotels);
  const [visas, setVisas] = useState(initialVisas);
  const [blogs, setBlogs] = useState(initialBlogs);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [subscribers, setSubscribers] = useState(initialSubscribers);
  const [users, setUsers] = useState(initialUsers);
  const [flights, setFlights] = useState(initialFlights);
  const [social, setSocial] = useState<SiteSettings>(
    initialSiteSettings || {
      id: "default",
      phone_number: "+918800637890",
      whatsapp_url: "https://wa.me/918800637890",
      facebook_url: "https://facebook.com",
      instagram_url: "https://instagram.com",
      youtube_url: "https://youtube.com",
      x_url: "https://x.com",
      linkedin_url: "https://linkedin.com",
    }
  );
  const [savingSocial, setSavingSocial] = useState(false);

  // Flight create
  const [fltOrigin, setFltOrigin] = useState("");
  const [fltOriginCode, setFltOriginCode] = useState("");
  const [fltDest, setFltDest] = useState("");
  const [fltDestCode, setFltDestCode] = useState("");
  const [fltAirline, setFltAirline] = useState("");
  const [fltNum, setFltNum] = useState("");
  const [fltDep, setFltDep] = useState("09:00");
  const [fltArr, setFltArr] = useState("12:30");
  const [fltDuration, setFltDuration] = useState("3h 30m");
  const [fltStops, setFltStops] = useState("Non-stop");
  const [fltCabin, setFltCabin] = useState("Economy");
  const [fltPrice, setFltPrice] = useState("₹ 15,000");
  const [fltAmount, setFltAmount] = useState("15000");
  const [fltImage, setFltImage] = useState(
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80"
  );

  // Package create + inline price edit
  const [pkgTitle, setPkgTitle] = useState("");
  const [pkgLocation, setPkgLocation] = useState("");
  const [pkgTheme, setPkgTheme] = useState("Packages");
  const [pkgNights, setPkgNights] = useState("3");
  const [pkgDays, setPkgDays] = useState("4");
  const [pkgPrice, setPkgPrice] = useState("On Demand");
  const [pkgAmount, setPkgAmount] = useState("");
  const [pkgDestId, setPkgDestId] = useState("");
  const [pkgImage, setPkgImage] = useState(
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
  );
  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [editPkgTitle, setEditPkgTitle] = useState("");
  const [editPkgLocation, setEditPkgLocation] = useState("");
  const [editPkgTheme, setEditPkgTheme] = useState("");
  const [editPkgDestId, setEditPkgDestId] = useState("");
  const [editPkgNights, setEditPkgNights] = useState("3");
  const [editPkgDays, setEditPkgDays] = useState("4");
  const [editPriceDisplay, setEditPriceDisplay] = useState("");
  const [editPriceAmount, setEditPriceAmount] = useState("");
  const [editPkgBadge, setEditPkgBadge] = useState("");
  const [editPkgOverview, setEditPkgOverview] = useState("");
  const [editPkgImage, setEditPkgImage] = useState("");
  const [savingPkg, setSavingPkg] = useState(false);
  const [notice, setNotice] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // Destination create
  const [destName, setDestName] = useState("");
  const [destCountry, setDestCountry] = useState("India");
  const [destTagline, setDestTagline] = useState("");
  const [destImage, setDestImage] = useState(
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80"
  );

  // Cruise create
  const [cruiseName, setCruiseName] = useState("");
  const [cruiseRoute, setCruiseRoute] = useState("");
  const [cruiseDuration, setCruiseDuration] = useState("3 Nights / 4 Days");
  const [cruisePrice, setCruisePrice] = useState("₹ 35,000 /-");
  const [cruiseImage, setCruiseImage] = useState(
    "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=900&q=80"
  );

  // Hotel create
  const [hotelName, setHotelName] = useState("");
  const [hotelLocation, setHotelLocation] = useState("");
  const [hotelCategory, setHotelCategory] = useState<"domestic" | "international">("domestic");
  const [hotelPrice, setHotelPrice] = useState("On Demand");
  const [hotelImage, setHotelImage] = useState(
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
  );

  // Visa create
  const [visaCountry, setVisaCountry] = useState("");
  const [visaProcessing, setVisaProcessing] = useState("5 - 7 Working Days");
  const [visaValidity, setVisaValidity] = useState("30 Days");
  const [visaPrice, setVisaPrice] = useState("₹ 7,500");
  const [visaImage, setVisaImage] = useState(
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
  );

  // Blog create
  const [blogTitle, setBlogTitle] = useState("");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogImage, setBlogImage] = useState(
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80"
  );

  const makeSlug = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Date.now().toString().slice(-4);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  // Enquiries
  const updateEnquiryStatus = async (
    id: string,
    status: "new" | "contacted" | "closed"
  ) => {
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);
    if (!error) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
    }
  };

  const deleteEnquiry = async (id: string) => {
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (!error) setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  // Packages
  const addPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("packages")
      .insert({
        slug: makeSlug(pkgTitle),
        title: pkgTitle,
        destination_id: pkgDestId || null,
        location_label: pkgLocation,
        theme_name: pkgTheme,
        duration_nights: Number(pkgNights),
        duration_days: Number(pkgDays),
        price_display: pkgPrice,
        price_amount: pkgAmount ? Number(pkgAmount) : null,
        image_url: pkgImage,
        is_best_selling: true,
      })
      .select()
      .single();
    if (!error && data) {
      setPackages((prev) => [data, ...prev]);
      setPkgTitle("");
      setPkgLocation("");
      setPkgAmount("");
      setNotice(`Added package "${data.title}"`);
    }
  };

  const startEditPackage = (p: TravelPackage) => {
    setEditingPkgId(p.id);
    setEditPkgTitle(p.title);
    setEditPkgLocation(p.location_label);
    setEditPkgTheme(p.theme_name);
    setEditPkgDestId(p.destination_id || "");
    setEditPkgNights(String(p.duration_nights));
    setEditPkgDays(String(p.duration_days));
    setEditPriceDisplay(p.price_display);
    setEditPriceAmount(p.price_amount != null ? String(p.price_amount) : "");
    setEditPkgBadge(p.badge_text || "");
    setEditPkgOverview(p.overview || "");
    setEditPkgImage(p.image_url);
  };

  const savePackageEdit = async (id: string) => {
    if (!editPkgTitle.trim() || !editPriceDisplay.trim()) return;
    setSavingPkg(true);
    const parsedAmount = editPriceAmount.trim()
      ? Number(editPriceAmount.trim())
      : null;
    const { data, error } = await supabase
      .from("packages")
      .update({
        title: editPkgTitle.trim(),
        location_label: editPkgLocation.trim(),
        theme_name: editPkgTheme.trim() || "Packages",
        destination_id: editPkgDestId || null,
        duration_nights: Number(editPkgNights) || 3,
        duration_days: Number(editPkgDays) || 4,
        price_display: editPriceDisplay.trim(),
        price_amount: Number.isFinite(parsedAmount) ? parsedAmount : null,
        badge_text: editPkgBadge.trim() || null,
        overview: editPkgOverview.trim() || null,
        image_url: editPkgImage,
      })
      .eq("id", id)
      .select()
      .single();
    setSavingPkg(false);
    if (!error && data) {
      setPackages((prev) => prev.map((p) => (p.id === id ? data : p)));
      setEditingPkgId(null);
      setNotice(`Updated package "${data.title}"`);
    }
  };

  const deletePackage = async (id: string) => {
    const { error } = await supabase.from("packages").delete().eq("id", id);
    if (!error) setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  // Destinations
  const addDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("destinations")
      .insert({
        slug: destName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
        name: destName,
        country: destCountry,
        tagline: destTagline,
        description: destTagline,
        image_url: destImage,
        activities_count: 4,
      })
      .select()
      .single();
    if (!error && data) {
      setDestinations((prev) => [...prev, data]);
      setDestName("");
      setDestTagline("");
      setNotice(`Added destination "${data.name}"`);
    }
  };

  const deleteDestination = async (id: string) => {
    const { error } = await supabase.from("destinations").delete().eq("id", id);
    if (!error) setDestinations((prev) => prev.filter((d) => d.id !== id));
  };

  // Cruises
  const addCruise = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("cruises")
      .insert({
        slug: makeSlug(cruiseName),
        name: cruiseName,
        route: cruiseRoute,
        duration_label: cruiseDuration,
        price_display: cruisePrice,
        price_amount: 35000,
        image_url: cruiseImage,
      })
      .select()
      .single();
    if (!error && data) {
      setCruises((prev) => [data, ...prev]);
      setCruiseName("");
      setCruiseRoute("");
      setNotice(`Added cruise "${data.name}"`);
    }
  };

  const deleteCruise = async (id: string) => {
    const { error } = await supabase.from("cruises").delete().eq("id", id);
    if (!error) setCruises((prev) => prev.filter((c) => c.id !== id));
  };

  // Hotels
  const addHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("hotels")
      .insert({
        slug: makeSlug(hotelName),
        name: hotelName,
        location: hotelLocation,
        category: hotelCategory,
        star_rating: 5,
        price_display: hotelPrice,
        image_url: hotelImage,
      })
      .select()
      .single();
    if (!error && data) {
      setHotels((prev) => [data, ...prev]);
      setHotelName("");
      setHotelLocation("");
      setNotice(`Added hotel "${data.name}"`);
    }
  };

  const deleteHotel = async (id: string) => {
    const { error } = await supabase.from("hotels").delete().eq("id", id);
    if (!error) setHotels((prev) => prev.filter((h) => h.id !== id));
  };

  // Visas
  const addVisa = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("visas")
      .insert({
        slug: makeSlug(visaCountry),
        country: visaCountry,
        processing_time: visaProcessing,
        validity: visaValidity,
        price_display: visaPrice,
        image_url: visaImage,
      })
      .select()
      .single();
    if (!error && data) {
      setVisas((prev) => [...prev, data]);
      setVisaCountry("");
      setNotice(`Added visa "${data.country}"`);
    }
  };

  const deleteVisa = async (id: string) => {
    const { error } = await supabase.from("visas").delete().eq("id", id);
    if (!error) setVisas((prev) => prev.filter((v) => v.id !== id));
  };

  // Blogs
  const addBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("blogs")
      .insert({
        slug: makeSlug(blogTitle),
        title: blogTitle,
        excerpt: blogExcerpt,
        content: blogContent || blogExcerpt,
        image_url: blogImage,
      })
      .select()
      .single();
    if (!error && data) {
      setBlogs((prev) => [data, ...prev]);
      setBlogTitle("");
      setBlogExcerpt("");
      setBlogContent("");
      setNotice(`Published blog "${data.title}"`);
    }
  };

  const deleteBlog = async (id: string) => {
    const { error } = await supabase.from("blogs").delete().eq("id", id);
    if (!error) setBlogs((prev) => prev.filter((b) => b.id !== id));
  };

  // Testimonials
  const toggleTestimonialApproval = async (id: string, current: boolean) => {
    const { error } = await supabase
      .from("testimonials")
      .update({ is_approved: !current })
      .eq("id", id);
    if (!error) {
      setTestimonials((prev) =>
        prev.map((t) => (t.id === id ? { ...t, is_approved: !current } : t))
      );
    }
  };

  const deleteTestimonial = async (id: string) => {
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (!error) setTestimonials((prev) => prev.filter((t) => t.id !== id));
  };

  // Users
  const toggleUserStatus = async (
    id: string,
    currentStatus: "active" | "blocked"
  ) => {
    const nextStatus = currentStatus === "active" ? "blocked" : "active";
    const { error } = await supabase
      .from("profiles")
      .update({ status: nextStatus })
      .eq("id", id);
    if (!error) {
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u))
      );
    }
  };

  const deleteUserProfile = async (id: string) => {
    const { error } = await supabase.from("profiles").delete().eq("id", id);
    if (!error) setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const deleteSubscriber = async (id: string) => {
    const { error } = await supabase
      .from("newsletter_subscribers")
      .delete()
      .eq("id", id);
    if (!error) setSubscribers((prev) => prev.filter((s) => s.id !== id));
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setNotice("");
    if (newPassword.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    setUpdatingPassword(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setUpdatingPassword(false);
    if (error) {
      setPasswordError(error.message);
      return;
    }
    setNewPassword("");
    setConfirmPassword("");
    setNotice("Admin password updated successfully!");
  };

  const addFlight = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("flights")
      .insert({
        origin: fltOrigin,
        origin_code: fltOriginCode.toUpperCase(),
        destination: fltDest,
        destination_code: fltDestCode.toUpperCase(),
        airline: fltAirline,
        flight_number: fltNum,
        departure_time: fltDep,
        arrival_time: fltArr,
        duration: fltDuration,
        stops: fltStops,
        cabin_class: fltCabin,
        price_display: fltPrice,
        price_amount: fltAmount ? Number(fltAmount) : null,
        image_url: fltImage,
        is_featured: true,
      })
      .select()
      .single();
    if (!error && data) {
      setFlights((prev) => [data, ...prev]);
      setFltOrigin("");
      setFltOriginCode("");
      setFltDest("");
      setFltDestCode("");
      setFltAirline("");
      setFltNum("");
      setNotice(`Added flight ${data.origin_code} → ${data.destination_code}`);
    }
  };

  const deleteFlight = async (id: string) => {
    const { error } = await supabase.from("flights").delete().eq("id", id);
    if (!error) setFlights((prev) => prev.filter((f) => f.id !== id));
  };

  const saveSocialSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSocial(true);
    setNotice("");
    const { error } = await supabase.from("site_settings").upsert({
      id: "default",
      phone_number: social.phone_number,
      whatsapp_url: social.whatsapp_url,
      facebook_url: social.facebook_url,
      instagram_url: social.instagram_url,
      youtube_url: social.youtube_url,
      x_url: social.x_url,
      linkedin_url: social.linkedin_url,
      updated_at: new Date().toISOString(),
    });
    setSavingSocial(false);
    if (!error) {
      setNotice("Social media links & contact settings saved!");
    }
  };

  const navItems: { id: TabId; label: string; count?: number; icon: React.ElementType }[] = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "enquiries", label: "Enquiries", count: enquiries.length, icon: MessageSquare },
    { id: "flights", label: "Flights", count: flights.length, icon: Plane },
    { id: "destinations", label: "Destinations", count: destinations.length, icon: MapPin },
    { id: "cruises", label: "Cruises", count: cruises.length, icon: Ship },
    { id: "hotels", label: "Hotels", count: hotels.length, icon: Building2 },
    { id: "visas", label: "Visas", count: visas.length, icon: Globe },
    { id: "blogs", label: "Blogs", count: blogs.length, icon: BookOpen },
    { id: "testimonials", label: "Testimonials", count: testimonials.length, icon: Star },
    { id: "users", label: "Users", count: users.length, icon: Users },
    { id: "newsletter", label: "Newsletter", count: subscribers.length, icon: Mail },
    { id: "social", label: "Social Links", icon: Share2 },
    { id: "packages", label: "Packages (Archive)", count: packages.length, icon: PackageIcon },
    { id: "security", label: "Change Password", icon: KeyRound },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-slate-950 text-slate-200 lg:flex">
        <div>
          <div className="border-b border-slate-800 px-5 py-5">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              TRAVELO
            </p>
            <h1 className="text-lg font-bold text-white">Admin Console</h1>
            <p className="mt-0.5 truncate text-[11px] text-slate-400">
              {userEmail}
            </p>
          </div>
          <nav className="space-y-1 p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setTab(item.id);
                    setNotice("");
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                    tab === item.id
                      ? "bg-indigo-600 text-white"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-slate-800 p-4">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-900"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </a>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600/20 py-2 text-xs font-semibold text-red-300 hover:bg-red-600 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 shadow-2xs sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen((s) => !s)}
              className="rounded-lg border p-2 text-slate-700 lg:hidden"
              aria-label="Toggle admin menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                {navItems.find((n) => n.id === tab)?.label}
              </h2>
              <p className="text-[11px] text-slate-500">
                Full Backend Management · TRAVELO
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Live Site</span>
            </a>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600 lg:hidden"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Mobile Quick-Swipe Tab Bar */}
        <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2.5 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setNotice("");
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  tab === item.id
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
                {item.count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      tab === item.id ? "bg-white/20 text-white" : "bg-white text-slate-600"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Nav Drawer */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="animate-fade-in fixed inset-0 z-50 flex justify-start bg-black/50 backdrop-blur-xs lg:hidden"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-modal-in flex h-full w-72 max-w-[85vw] flex-col justify-between overflow-y-auto bg-slate-950 p-4 text-white shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                      TRAVELO
                    </p>
                    <p className="text-sm font-bold">Admin Console</p>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setTab(item.id);
                          setSidebarOpen(false);
                          setNotice("");
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                          tab === item.id
                            ? "bg-indigo-600 text-white"
                            : "text-slate-300 hover:bg-slate-900"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        {item.count !== undefined && (
                          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px]">
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600/20 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-600 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div key={tab} className="animate-page-in flex-1 p-4 sm:p-6">
          {notice && (
            <div className="animate-modal-in mb-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
              <span>{notice}</span>
              <button onClick={() => setNotice("")}>
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* OVERVIEW */}
          {tab === "overview" && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {navItems
                .filter((n) => n.id !== "overview")
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setTab(item.id)}
                      className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md sm:p-5"
                    >
                      <Icon className="h-6 w-6 text-indigo-600" />
                      <p className="mt-3 text-2xl font-bold text-slate-900">
                        {item.count ?? 0}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        {item.label}
                      </p>
                    </button>
                  );
                })}
            </div>
          )}

          {/* ENQUIRIES */}
          {tab === "enquiries" && (
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold uppercase text-indigo-700">
                        {enq.enquiry_type}
                      </span>
                      {enq.reference_title && (
                        <span className="text-xs font-semibold text-amber-600">
                          {enq.reference_title}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">
                        {new Date(enq.created_at).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="mt-2 font-bold">
                      {enq.name} ·{" "}
                      <span className="font-normal text-slate-600">
                        {enq.country_code || ""} {enq.phone} · {enq.email}
                      </span>
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Destination: {enq.destination || "—"} | Date:{" "}
                      {enq.start_date || "—"} | Nights: {enq.nights ?? "—"} |
                      Guests: {enq.adults ?? 2}A / {enq.children ?? 0}C
                    </p>
                    {enq.comments && (
                      <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                        {enq.comments}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        updateEnquiryStatus(
                          enq.id,
                          e.target.value as "new" | "contacted" | "closed"
                        )
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      onClick={() => deleteEnquiry(enq.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PACKAGES */}
          {tab === "packages" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addPackage}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Add New Package
                </h3>
                <input
                  required
                  placeholder="Package Title"
                  value={pkgTitle}
                  onChange={(e) => setPkgTitle(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <select
                  value={pkgDestId}
                  onChange={(e) => setPkgDestId(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                >
                  <option value="">Link to Destination (Optional)</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  placeholder="Location Label (e.g. Manali)"
                  value={pkgLocation}
                  onChange={(e) => setPkgLocation(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Theme (e.g. Hill Station Holiday)"
                  value={pkgTheme}
                  onChange={(e) => setPkgTheme(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Nights"
                    value={pkgNights}
                    onChange={(e) => setPkgNights(e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Days"
                    value={pkgDays}
                    onChange={(e) => setPkgDays(e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Display Price (₹ 19,999)"
                    value={pkgPrice}
                    onChange={(e) => setPkgPrice(e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Amount (19999)"
                    value={pkgAmount}
                    onChange={(e) => setPkgAmount(e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-xs"
                  />
                </div>
                <MediaUploadInput
                  folder="packages"
                  value={pkgImage}
                  onChange={setPkgImage}
                  label="Package Photo or Video"
                  recommendedSize="1200 × 800 px (3:2 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  Create Package
                </button>
              </form>

              <div className="space-y-3 lg:col-span-8">
                {packages.map((p) => {
                  const isEditing = editingPkgId === p.id;
                  return (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image_url}
                            alt={p.title}
                            className="h-14 w-20 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-bold">{p.title}</h4>
                            <p className="text-xs text-slate-500">
                              {p.location_label} · {p.duration_nights}N/
                              {p.duration_days}D ·{" "}
                              <span className="font-semibold text-indigo-700">
                                {p.price_display}
                              </span>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              if (isEditing) {
                                setEditingPkgId(null);
                              } else {
                                startEditPackage(p);
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            {isEditing ? "Close" : "Edit"}
                          </button>
                          <button
                            onClick={() => deletePackage(p.id)}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="animate-modal-in mt-4 space-y-3 border-t border-slate-100 pt-4">
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Package Title
                              </label>
                              <input
                                type="text"
                                value={editPkgTitle}
                                onChange={(e) => setEditPkgTitle(e.target.value)}
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Location Label
                              </label>
                              <input
                                type="text"
                                value={editPkgLocation}
                                onChange={(e) =>
                                  setEditPkgLocation(e.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Linked Destination
                              </label>
                              <select
                                value={editPkgDestId}
                                onChange={(e) =>
                                  setEditPkgDestId(e.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              >
                                <option value="">None</option>
                                {destinations.map((d) => (
                                  <option key={d.id} value={d.id}>
                                    {d.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Theme
                              </label>
                              <input
                                type="text"
                                value={editPkgTheme}
                                onChange={(e) => setEditPkgTheme(e.target.value)}
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Badge (e.g. 15 % Off)
                              </label>
                              <input
                                type="text"
                                value={editPkgBadge}
                                onChange={(e) => setEditPkgBadge(e.target.value)}
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Nights
                              </label>
                              <input
                                type="number"
                                value={editPkgNights}
                                onChange={(e) =>
                                  setEditPkgNights(e.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Days
                              </label>
                              <input
                                type="number"
                                value={editPkgDays}
                                onChange={(e) => setEditPkgDays(e.target.value)}
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Display Price
                              </label>
                              <input
                                type="text"
                                value={editPriceDisplay}
                                onChange={(e) =>
                                  setEditPriceDisplay(e.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                                Numeric ₹
                              </label>
                              <input
                                type="number"
                                value={editPriceAmount}
                                onChange={(e) =>
                                  setEditPriceAmount(e.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                              Overview
                            </label>
                            <textarea
                              rows={2}
                              value={editPkgOverview}
                              onChange={(e) =>
                                setEditPkgOverview(e.target.value)
                              }
                              className="w-full rounded-lg border px-3 py-2 text-base sm:text-xs"
                            />
                          </div>

                          <MediaUploadInput
                            folder="packages"
                            value={editPkgImage}
                            onChange={setEditPkgImage}
                            label="Update Package Photo or Video"
                            recommendedSize="1200 × 800 px (3:2 landscape) · Max 50 MB"
                          />

                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              disabled={savingPkg}
                              onClick={() => savePackageEdit(p.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                            >
                              <Save className="h-3.5 w-3.5" />
                              {savingPkg ? "Saving..." : "Save Changes"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPkgId(null)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* DESTINATIONS */}
          {tab === "destinations" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addDestination}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Add Destination
                </h3>
                <input
                  required
                  placeholder="Destination Name"
                  value={destName}
                  onChange={(e) => setDestName(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="Country"
                  value={destCountry}
                  onChange={(e) => setDestCountry(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Tagline"
                  value={destTagline}
                  onChange={(e) => setDestTagline(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <MediaUploadInput
                  folder="destinations"
                  value={destImage}
                  onChange={setDestImage}
                  label="Destination Photo or Video"
                  recommendedSize="1200 × 750 px (16:10 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white"
                >
                  Add Destination
                </button>
              </form>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                {destinations.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={d.image_url}
                        alt={d.name}
                        className="h-12 w-16 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-bold">{d.name}</h4>
                        <p className="text-xs text-slate-500">{d.country}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteDestination(d.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CRUISES */}
          {tab === "cruises" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addCruise}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Add Cruise
                </h3>
                <input
                  required
                  placeholder="Cruise Name"
                  value={cruiseName}
                  onChange={(e) => setCruiseName(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="Route (e.g. Mumbai → Goa)"
                  value={cruiseRoute}
                  onChange={(e) => setCruiseRoute(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Duration (e.g. 3 Nights / 4 Days)"
                  value={cruiseDuration}
                  onChange={(e) => setCruiseDuration(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Display Price"
                  value={cruisePrice}
                  onChange={(e) => setCruisePrice(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <MediaUploadInput
                  folder="cruises"
                  value={cruiseImage}
                  onChange={setCruiseImage}
                  label="Cruise Photo or Video"
                  recommendedSize="1200 × 800 px (3:2 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white"
                >
                  Add Cruise
                </button>
              </form>
              <div className="space-y-3 lg:col-span-8">
                {cruises.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={c.image_url}
                        alt={c.name}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-bold">{c.name}</h4>
                        <p className="text-xs text-slate-500">
                          {c.route} · {c.duration_label} · {c.price_display}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteCruise(c.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HOTELS */}
          {tab === "hotels" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addHotel}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Add Hotel
                </h3>
                <input
                  required
                  placeholder="Hotel Name"
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="Location"
                  value={hotelLocation}
                  onChange={(e) => setHotelLocation(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <select
                  value={hotelCategory}
                  onChange={(e) =>
                    setHotelCategory(
                      e.target.value as "domestic" | "international"
                    )
                  }
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                >
                  <option value="domestic">Domestic</option>
                  <option value="international">International</option>
                </select>
                <input
                  placeholder="Display Price"
                  value={hotelPrice}
                  onChange={(e) => setHotelPrice(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <MediaUploadInput
                  folder="hotels"
                  value={hotelImage}
                  onChange={setHotelImage}
                  label="Hotel Photo or Video"
                  recommendedSize="1200 × 800 px (3:2 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white"
                >
                  Add Hotel
                </button>
              </form>
              <div className="space-y-3 lg:col-span-8">
                {hotels.map((h) => (
                  <div
                    key={h.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={h.image_url}
                        alt={h.name}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-bold">{h.name}</h4>
                        <p className="text-xs text-slate-500">
                          {h.location} · {h.category} · {h.price_display}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteHotel(h.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VISAS */}
          {tab === "visas" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addVisa}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Add Visa
                </h3>
                <input
                  required
                  placeholder="Country"
                  value={visaCountry}
                  onChange={(e) => setVisaCountry(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Processing Time"
                  value={visaProcessing}
                  onChange={(e) => setVisaProcessing(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Validity"
                  value={visaValidity}
                  onChange={(e) => setVisaValidity(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  placeholder="Display Price"
                  value={visaPrice}
                  onChange={(e) => setVisaPrice(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <MediaUploadInput
                  folder="visas"
                  value={visaImage}
                  onChange={setVisaImage}
                  label="Visa Cover Photo or Video"
                  recommendedSize="1200 × 750 px (16:10 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white"
                >
                  Add Visa
                </button>
              </form>
              <div className="space-y-3 lg:col-span-8">
                {visas.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div>
                      <h4 className="text-sm font-bold">{v.country}</h4>
                      <p className="text-xs text-slate-500">
                        {v.processing_time} · {v.validity} · {v.price_display}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteVisa(v.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOGS */}
          {tab === "blogs" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addBlog}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Publish Blog Post
                </h3>
                <input
                  required
                  placeholder="Blog Title"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="Short Excerpt"
                  value={blogExcerpt}
                  onChange={(e) => setBlogExcerpt(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <textarea
                  rows={4}
                  placeholder="Full Article Content"
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-xs"
                />
                <MediaUploadInput
                  folder="blogs"
                  value={blogImage}
                  onChange={setBlogImage}
                  label="Blog Cover Photo or Video"
                  recommendedSize="1200 × 675 px (16:9 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white"
                >
                  Publish Blog
                </button>
              </form>
              <div className="space-y-3 lg:col-span-8">
                {blogs.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={b.image_url}
                        alt={b.title}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-bold">{b.title}</h4>
                        <p className="text-xs text-slate-500">
                          {b.published_at} · {b.author}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteBlog(b.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TESTIMONIALS */}
          {tab === "testimonials" && (
            <div className="space-y-3">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{t.name}</span>
                      <span className="text-xs text-amber-500">
                        {"★".repeat(t.rating)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          t.is_approved
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {t.is_approved ? "Approved" : "Pending"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{t.review}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        toggleTestimonialApproval(t.id, t.is_approved)
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {t.is_approved ? "Hide" : "Approve"}
                    </button>
                    <button
                      onClick={() => deleteTestimonial(t.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* USERS */}
          {tab === "users" && (
            <div className="space-y-3">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                      {(u.full_name || u.email).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold">
                          {u.full_name || "Traveler"}
                        </h4>
                        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase text-indigo-700">
                          {u.role}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            u.status === "active"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {u.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {u.email}
                        {u.phone ? ` · ${u.phone}` : ""} · Joined{" "}
                        {new Date(u.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {u.role !== "admin" && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleUserStatus(u.id, u.status)}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                          u.status === "active"
                            ? "bg-amber-600 hover:bg-amber-700"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                      >
                        {u.status === "active" ? (
                          <>
                            <ShieldBan className="h-3.5 w-3.5" /> Block
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5" /> Activate
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteUserProfile(u.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* NEWSLETTER */}
          {tab === "newsletter" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900">
                Newsletter Subscribers
              </h3>
              <ul className="mt-3 divide-y text-xs">
                {subscribers.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span className="font-medium">{s.email}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">
                        {new Date(s.created_at).toLocaleDateString()}
                      </span>
                      <button
                        onClick={() => deleteSubscriber(s.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* FLIGHTS */}
          {tab === "flights" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={addFlight}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4 lg:self-start"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-700">
                  <Plus className="h-4 w-4" /> Add Flight Deal
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    required
                    placeholder="From City"
                    value={fltOrigin}
                    onChange={(e) => setFltOrigin(e.target.value)}
                    className="col-span-2 rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    required
                    placeholder="DEL"
                    value={fltOriginCode}
                    onChange={(e) => setFltOriginCode(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base uppercase sm:text-xs"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    required
                    placeholder="To City"
                    value={fltDest}
                    onChange={(e) => setFltDest(e.target.value)}
                    className="col-span-2 rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    required
                    placeholder="DXB"
                    value={fltDestCode}
                    onChange={(e) => setFltDestCode(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base uppercase sm:text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    placeholder="Airline (Emirates)"
                    value={fltAirline}
                    onChange={(e) => setFltAirline(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    required
                    placeholder="Flight # (EK 511)"
                    value={fltNum}
                    onChange={(e) => setFltNum(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    placeholder="Dep (09:00)"
                    value={fltDep}
                    onChange={(e) => setFltDep(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    placeholder="Arr (12:30)"
                    value={fltArr}
                    onChange={(e) => setFltArr(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    placeholder="3h 30m"
                    value={fltDuration}
                    onChange={(e) => setFltDuration(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Stops (Non-stop)"
                    value={fltStops}
                    onChange={(e) => setFltStops(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <select
                    value={fltCabin}
                    onChange={(e) => setFltCabin(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  >
                    <option value="Economy">Economy</option>
                    <option value="Premium Economy">Premium Economy</option>
                    <option value="Business">Business</option>
                    <option value="First Class">First Class</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Display Fare (₹ 15,000)"
                    value={fltPrice}
                    onChange={(e) => setFltPrice(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Amount (15000)"
                    value={fltAmount}
                    onChange={(e) => setFltAmount(e.target.value)}
                    className="rounded-lg border px-3 py-2 text-base sm:text-xs"
                  />
                </div>
                <MediaUploadInput
                  folder="flights"
                  value={fltImage}
                  onChange={setFltImage}
                  label="Flight Destination Photo or Video"
                  recommendedSize="1200 × 800 px (3:2 landscape) · Max 50 MB"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  Add Flight
                </button>
              </form>

              <div className="space-y-3 lg:col-span-8">
                {flights.map((f) => (
                  <div
                    key={f.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={f.image_url}
                        alt={f.destination}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-bold">
                          {f.origin} ({f.origin_code}) → {f.destination} (
                          {f.destination_code})
                        </h4>
                        <p className="text-xs text-slate-500">
                          {f.airline} · {f.flight_number} · {f.duration} ·{" "}
                          {f.stops} ·{" "}
                          <span className="font-semibold text-indigo-700">
                            {f.price_display}
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteFlight(f.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SOCIAL LINKS */}
          {tab === "social" && (
            <div className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-700">
                <Share2 className="h-5 w-5" />
                <h3 className="text-base font-bold text-slate-900">
                  Social Media &amp; Sidebar Links
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Update the links for the floating left sidebar and footer icons.
                The Call button automatically opens the Contact Us page.
              </p>

              <form onSubmit={saveSocialSettings} className="mt-5 space-y-3.5">
                {[
                  { label: "WhatsApp URL", key: "whatsapp_url", placeholder: "https://wa.me/918800637890" },
                  { label: "Instagram URL", key: "instagram_url", placeholder: "https://instagram.com/yourhandle" },
                  { label: "Facebook URL", key: "facebook_url", placeholder: "https://facebook.com/yourpage" },
                  { label: "YouTube URL", key: "youtube_url", placeholder: "https://youtube.com/@yourchannel" },
                  { label: "X (Twitter) URL", key: "x_url", placeholder: "https://x.com/yourhandle" },
                  { label: "LinkedIn URL", key: "linkedin_url", placeholder: "https://linkedin.com/company/yourcompany" },
                  { label: "Contact Phone Number", key: "phone_number", placeholder: "+918800637890" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={social[field.key as keyof SiteSettings]}
                      onChange={(e) =>
                        setSocial((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base focus:border-indigo-500 focus:outline-none sm:text-xs"
                    />
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={savingSocial}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  {savingSocial ? "Saving..." : "Save Social Links"}
                </button>
              </form>
            </div>
          )}

          {/* SECURITY / CHANGE PASSWORD */}
          {tab === "security" && (
            <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-700">
                <KeyRound className="h-5 w-5" />
                <h3 className="text-base font-bold text-slate-900">
                  Change Admin Password
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Logged in as <strong>{userEmail}</strong>
              </p>

              <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    New Password
                  </label>
                  <input
                    required
                    minLength={6}
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Confirm New Password
                  </label>
                  <input
                    required
                    minLength={6}
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                {passwordError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                    {passwordError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={updatingPassword}
                  className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
                >
                  {updatingPassword ? "Updating..." : "Update Password"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
