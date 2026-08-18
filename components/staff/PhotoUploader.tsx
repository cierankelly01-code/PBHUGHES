"use client";

import { useRef, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { recordJobPhoto } from "@/app/staff/actions";

/**
 * Camera-roll photo upload with client-side compression (§9a):
 * longest edge capped at 1600px, JPEG q0.8 — van 4G friendly.
 */
export default function PhotoUploader({ jobId }: { jobId: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function compress(file: File): Promise<Blob> {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return new Promise((resolve, reject) =>
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("compress failed"))),
        "image/jpeg",
        0.8,
      ),
    );
  }

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    setBusy(true);
    setError(null);
    try {
      for (const file of files) {
        const blob = await compress(file);
        const path = `${jobId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
        const { error: upErr } = await supabase.storage
          .from("job-photos")
          .upload(path, blob, { contentType: "image/jpeg" });
        if (upErr) throw upErr;
        await recordJobPhoto(jobId, path);
      }
    } catch {
      setError("Upload didn't work — try again when you've got better signal.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label
        className={`flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-dashed border-steel-light px-4 py-3 font-semibold text-navy-800 active:bg-paper-deep ${
          busy ? "opacity-60" : ""
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2v11Z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
        {busy ? "Uploading…" : "Add photos"}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={onChange}
          disabled={busy}
        />
      </label>
      {error ? <p className="mt-2 text-sm font-medium text-danger">{error}</p> : null}
    </div>
  );
}
