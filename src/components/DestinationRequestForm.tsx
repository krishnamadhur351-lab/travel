"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function DestinationRequestForm({
  destinationName,
}: {
  destinationName: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [comments, setComments] = useState("");
  const [confirmSend, setConfirmSend] = useState("yes");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmSend !== "yes") {
      setError("Please select Yes to send this request.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: err } = await supabase.from("enquiries").insert({
        enquiry_type: "destination",
        reference_title: destinationName,
        destination: destinationName,
        name,
        email,
        phone,
        comments: comments || null,
      });
      if (err) throw err;
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setComments("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to submit.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white text-[#1a1a1a] shadow-2xl">
      <div className="flex items-center justify-between bg-[#0f4c5c] px-5 py-3.5 text-white">
        <h3 className="text-sm font-bold uppercase tracking-wide">
          REQUEST FOR {destinationName}
        </h3>
        <span className="rounded-full bg-[#e07a5f] px-2.5 py-0.5 text-[10px] font-bold">
          On Demand
        </span>
      </div>

      {submitted ? (
        <div className="p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
          <p className="mt-2 font-bold">Request Submitted!</p>
          <p className="mt-1 text-xs text-gray-600">
            Our {destinationName} specialist will contact you soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3 p-5">
          <input
            required
            type="text"
            placeholder="Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0f4c5c] focus:outline-none"
          />
          <input
            required
            type="email"
            placeholder="Email Id *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0f4c5c] focus:outline-none"
          />
          <input
            required
            type="tel"
            placeholder="Mobile No. *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0f4c5c] focus:outline-none"
          />
          <textarea
            rows={2}
            placeholder="Your Question / Travel Dates..."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0f4c5c] focus:outline-none"
          />
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>Send this query?</span>
            <div className="flex gap-3">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  checked={confirmSend === "yes"}
                  onChange={() => setConfirmSend("yes")}
                />
                Yes
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  checked={confirmSend === "no"}
                  onChange={() => setConfirmSend("no")}
                />
                No
              </label>
            </div>
          </div>
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#0f4c5c] py-2.5 text-xs font-bold text-white transition hover:bg-[#0a3642] disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
}
