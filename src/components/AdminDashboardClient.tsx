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
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  Destination,
  Enquiry,
  Testimonial,
  TravelPackage,
  UserProfile,
} from "@/lib/types";

interface Subscriber {
  id: string;
  email: string;
  created_at: string;
}

export function AdminDashboardClient({
  userEmail,
  initialEnquiries,
  initialPackages,
  initialDestinations,
  initialTestimonials,
  initialSubscribers,
  initialUsers,
}: {
  userEmail: string;
  initialEnquiries: Enquiry[];
  initialPackages: TravelPackage[];
  initialDestinations: Destination[];
  initialTestimonials: Testimonial[];
  initialSubscribers: Subscriber[];
  initialUsers: UserProfile[];
}) {
  const router = useRouter();
  const supabase = createClient();

  const [tab, setTab] = useState<
    | "enquiries"
    | "packages"
    | "destinations"
    | "testimonials"
    | "newsletter"
    | "users"
  >("enquiries");

  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [packages, setPackages] = useState(initialPackages);
  const [destinations, setDestinations] = useState(initialDestinations);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [subscribers] = useState(initialSubscribers);
  const [users, setUsers] = useState(initialUsers);

  // Add Package form state
  const [pkgTitle, setPkgTitle] = useState("");
  const [pkgLocation, setPkgLocation] = useState("");
  const [pkgTheme, setPkgTheme] = useState("Packages");
  const [pkgNights, setPkgNights] = useState("3");
  const [pkgDays, setPkgDays] = useState("4");
  const [pkgPrice, setPkgPrice] = useState("On Demand");
  const [pkgImage, setPkgImage] = useState(
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
  );

  // Edit Package Price state
  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [editPriceDisplay, setEditPriceDisplay] = useState("");
  const [editPriceAmount, setEditPriceAmount] = useState("");
  const [savingPrice, setSavingPrice] = useState(false);
  const [priceNotice, setPriceNotice] = useState("");

  // Add Destination form state
  const [destName, setDestName] = useState("");
  const [destCountry, setDestCountry] = useState("India");
  const [destTagline, setDestTagline] = useState("");
  const [destImage, setDestImage] = useState(
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80"
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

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

  const addPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      pkgTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);
    const { data, error } = await supabase
      .from("packages")
      .insert({
        slug,
        title: pkgTitle,
        location_label: pkgLocation,
        theme_name: pkgTheme,
        duration_nights: Number(pkgNights),
        duration_days: Number(pkgDays),
        price_display: pkgPrice,
        image_url: pkgImage,
        is_best_selling: true,
      })
      .select()
      .single();
    if (!error && data) {
      setPackages((prev) => [data, ...prev]);
      setPkgTitle("");
      setPkgLocation("");
    }
  };

  const deletePackage = async (id: string) => {
    const { error } = await supabase.from("packages").delete().eq("id", id);
    if (!error) setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  const startEditPrice = (p: TravelPackage) => {
    setEditingPkgId(p.id);
    setEditPriceDisplay(p.price_display);
    setEditPriceAmount(p.price_amount != null ? String(p.price_amount) : "");
    setPriceNotice("");
  };

  const savePackagePrice = async (id: string) => {
    if (!editPriceDisplay.trim()) return;
    setSavingPrice(true);
    setPriceNotice("");
    const parsedAmount = editPriceAmount.trim()
      ? Number(editPriceAmount.trim())
      : null;
    const { data, error } = await supabase
      .from("packages")
      .update({
        price_display: editPriceDisplay.trim(),
        price_amount: Number.isFinite(parsedAmount) ? parsedAmount : null,
      })
      .eq("id", id)
      .select()
      .single();
    setSavingPrice(false);
    if (!error && data) {
      setPackages((prev) => prev.map((p) => (p.id === id ? data : p)));
      setEditingPkgId(null);
      setPriceNotice(`Updated price for "${data.title}"`);
    }
  };

  const addDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = destName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const { data, error } = await supabase
      .from("destinations")
      .insert({
        slug,
        name: destName,
        country: destCountry,
        tagline: destTagline,
        description: destTagline,
        image_url: destImage,
        activities_count: 5,
      })
      .select()
      .single();
    if (!error && data) {
      setDestinations((prev) => [...prev, data]);
      setDestName("");
      setDestTagline("");
    }
  };

  const deleteDestination = async (id: string) => {
    const { error } = await supabase.from("destinations").delete().eq("id", id);
    if (!error) setDestinations((prev) => prev.filter((d) => d.id !== id));
  };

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

  return (
    <div className="min-h-screen bg-[#faf7f2] pt-16">
      {/* Top Bar */}
      <div className="bg-[#0f4c5c] py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              TRAVELO Backend Access Portal
            </h1>
            <p className="mt-1 text-xs text-white/80">
              Signed in as {userEmail}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#e07a5f]"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap">
          {[
            { id: "enquiries", label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
            { id: "packages", label: `Packages (${packages.length})`, icon: PackageIcon },
            { id: "destinations", label: `Destinations (${destinations.length})`, icon: MapPin },
            { id: "testimonials", label: `Testimonials (${testimonials.length})`, icon: Star },
            { id: "newsletter", label: `Newsletter (${subscribers.length})`, icon: Mail },
            { id: "users", label: `Users (${users.length})`, icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  tab === item.id
                    ? "bg-[#0f4c5c] text-white shadow"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <div className="mt-6 space-y-4">
            {enquiries.length === 0 ? (
              <p className="rounded-xl bg-white p-8 text-center text-sm text-gray-500">
                No enquiries yet.
              </p>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-2xl bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#0f4c5c]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#0f4c5c]">
                        {enq.enquiry_type}
                      </span>
                      {enq.reference_title && (
                        <span className="text-xs font-semibold text-[#e07a5f]">
                          {enq.reference_title}
                        </span>
                      )}
                      <span className="text-[11px] text-gray-400">
                        {new Date(enq.created_at).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="mt-2 font-bold text-[#1a1a1a]">
                      {enq.name} ·{" "}
                      <span className="font-normal text-gray-600">
                        {enq.country_code || ""} {enq.phone} · {enq.email}
                      </span>
                    </h3>
                    <p className="mt-1 text-xs text-gray-600">
                      Destination: {enq.destination || "—"} | Date:{" "}
                      {enq.start_date || "—"} | Nights: {enq.nights ?? "—"} |
                      Guests: {enq.adults ?? 2}A / {enq.children ?? 0}C
                    </p>
                    {enq.comments && (
                      <p className="mt-2 rounded-lg bg-gray-50 p-2.5 text-xs text-gray-700">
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
                      className="rounded-lg border border-gray-300 px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      onClick={() => deleteEnquiry(enq.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Delete enquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* PACKAGES TAB */}
        {tab === "packages" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={addPackage}
              className="space-y-3 rounded-2xl bg-white p-5 shadow-xs lg:col-span-4 lg:self-start"
            >
              <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#0f4c5c]">
                <Plus className="h-4 w-4" /> Add New Package
              </h2>
              <input
                required
                placeholder="Package Title"
                value={pkgTitle}
                onChange={(e) => setPkgTitle(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-xs"
              />
              <input
                required
                placeholder="Location (e.g. Manali)"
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
              <input
                placeholder="Display Price (e.g. ₹ 19,999)"
                value={pkgPrice}
                onChange={(e) => setPkgPrice(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-xs"
              />
              <input
                placeholder="Image URL"
                value={pkgImage}
                onChange={(e) => setPkgImage(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#0f4c5c] py-2 text-xs font-semibold text-white"
              >
                Create Package
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {priceNotice && (
                <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
                  {priceNotice}
                </div>
              )}
              {packages.map((p) => {
                const isEditing = editingPkgId === p.id;
                return (
                  <div
                    key={p.id}
                    className="rounded-xl bg-white p-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="h-14 w-20 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="text-sm font-bold">{p.title}</h3>
                          <p className="text-xs text-gray-500">
                            {p.location_label} · {p.duration_nights}N/
                            {p.duration_days}D ·{" "}
                            <span className="font-semibold text-[#0f4c5c]">
                              {p.price_display}
                            </span>
                            {p.price_amount != null && (
                              <span className="ml-1 text-[11px] text-gray-400">
                                (₹{p.price_amount.toLocaleString("en-IN")})
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            isEditing
                              ? setEditingPkgId(null)
                              : startEditPrice(p)
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-[#0f4c5c]/30 px-3 py-1.5 text-xs font-semibold text-[#0f4c5c] hover:bg-[#0f4c5c] hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit Price
                        </button>
                        <button
                          onClick={() => deletePackage(p.id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                          title="Delete package"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="mt-3 flex flex-wrap items-end gap-2 border-t border-gray-100 pt-3">
                        <div className="min-w-[160px] flex-1">
                          <label className="mb-1 block text-[11px] font-semibold text-gray-600">
                            Display Price (e.g. ₹ 24,999 or On Demand)
                          </label>
                          <input
                            type="text"
                            value={editPriceDisplay}
                            onChange={(e) =>
                              setEditPriceDisplay(e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs focus:border-[#0f4c5c] focus:outline-none"
                          />
                        </div>
                        <div className="w-40">
                          <label className="mb-1 block text-[11px] font-semibold text-gray-600">
                            Numeric Amount (₹)
                          </label>
                          <input
                            type="number"
                            value={editPriceAmount}
                            onChange={(e) => setEditPriceAmount(e.target.value)}
                            placeholder="e.g. 24999"
                            className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs focus:border-[#0f4c5c] focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          disabled={savingPrice}
                          onClick={() => savePackagePrice(p.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#e07a5f] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#c96449] disabled:opacity-60"
                        >
                          <Save className="h-3.5 w-3.5" />
                          {savingPrice ? "Saving..." : "Save"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingPkgId(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
                        >
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DESTINATIONS TAB */}
        {tab === "destinations" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={addDestination}
              className="space-y-3 rounded-2xl bg-white p-5 shadow-xs lg:col-span-4 lg:self-start"
            >
              <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#0f4c5c]">
                <Plus className="h-4 w-4" /> Add Destination
              </h2>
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
              <input
                placeholder="Image URL"
                value={destImage}
                onChange={(e) => setDestImage(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#0f4c5c] py-2 text-xs font-semibold text-white"
              >
                Add Destination
              </button>
            </form>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {destinations.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between rounded-xl bg-white p-3 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={d.image_url}
                      alt={d.name}
                      className="h-12 w-16 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-bold">{d.name}</h3>
                      <p className="text-xs text-gray-500">{d.country}</p>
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

        {/* TESTIMONIALS TAB */}
        {tab === "testimonials" && (
          <div className="mt-6 space-y-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-xs"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{t.name}</span>
                    <span className="text-xs text-[#e07a5f]">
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
                  <p className="mt-1 text-xs text-gray-600">{t.review}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      toggleTestimonialApproval(t.id, t.is_approved)
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0f4c5c] px-3 py-1.5 text-xs font-semibold text-white"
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

        {/* NEWSLETTER TAB */}
        {tab === "newsletter" && (
          <div className="mt-6 rounded-2xl bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-[#0f4c5c]">
              Newsletter Subscribers
            </h2>
            <ul className="mt-3 divide-y text-xs">
              {subscribers.map((s) => (
                <li key={s.id} className="flex justify-between py-2.5">
                  <span className="font-medium">{s.email}</span>
                  <span className="text-gray-400">
                    {new Date(s.created_at).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* USERS TAB */}
        {tab === "users" && (
          <div className="mt-6 space-y-3">
            {users.length === 0 ? (
              <p className="rounded-xl bg-white p-8 text-center text-sm text-gray-500">
                No registered users yet.
              </p>
            ) : (
              users.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f4c5c] text-sm font-bold text-white">
                      {(u.full_name || u.email).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-[#182226]">
                          {u.full_name || "Traveler"}
                        </h3>
                        <span className="rounded-full bg-[#0f4c5c]/10 px-2 py-0.5 text-[10px] font-bold uppercase text-[#0f4c5c]">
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
                      <p className="text-xs text-gray-500">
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
                            <ShieldBan className="h-3.5 w-3.5" />
                            Block
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Activate
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteUserProfile(u.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        title="Remove user profile"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
