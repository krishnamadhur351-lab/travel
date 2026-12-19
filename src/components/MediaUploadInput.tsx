"use client";

import React, { useRef, useState } from "react";
import {
  UploadCloud,
  Loader2,
  CheckCircle2,
  Film,
  Image as ImageIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const MAX_FILE_SIZE_MB = 50;

export function MediaUploadInput({
  folder,
  value,
  onChange,
  label = "Upload Photo or Video",
  recommendedSize = "1200 × 800 px (3:2 landscape) · Max 50 MB",
}: {
  folder: string;
  value: string;
  onChange: (url: string) => void;
  label?: string;
  recommendedSize?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileInfo, setFileInfo] = useState("");

  const isVideo = /\.(mp4|webm|mov|m4v)(\?|$)/i.test(value);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File is too large. Maximum allowed size is ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    setUploading(true);
    setError("");
    setFileName(file.name);
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    setFileInfo(`${sizeMb} MB`);

    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "bin";
      const path = `${folder}/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("media")
        .upload(path, file, { upsert: true });

      if (uploadErr) throw uploadErr;

      const { data } = supabase.storage.from("media").getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to upload file."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold text-slate-700">
        {label}
      </label>
      <p className="text-[11px] text-slate-500">
        Recommended size: <span className="font-semibold text-indigo-700">{recommendedSize}</span> (auto-fits card box)
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 px-3 py-3 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50 disabled:opacity-60"
      >
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uploading {fileName}...
          </>
        ) : (
          <>
            <UploadCloud className="h-4 w-4" />
            {value ? "Change Photo / Video" : "Choose Photo or Video"}
          </>
        )}
      </button>

      {value && !uploading && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {isVideo ? (
            <video
              src={value}
              controls
              className="h-32 w-full object-cover"
            />
          ) : (
            <img
              src={value}
              alt="Uploaded preview"
              className="h-32 w-full object-cover"
            />
          )}
          <p className="flex items-center justify-between px-2.5 py-1.5 text-[11px] font-medium text-emerald-700">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              {isVideo ? (
                <span className="flex items-center gap-1">
                  <Film className="h-3 w-3" /> Video ready
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <ImageIcon className="h-3 w-3" /> Photo ready
                </span>
              )}
            </span>
            {fileInfo && <span className="text-slate-500">{fileInfo}</span>}
          </p>
        </div>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
