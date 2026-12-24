"use client";

import React, { useRef, useState } from "react";
import { Eye, FileImage, Loader2, Trash2, UploadCloud, X } from "lucide-react";
import {
  deleteDiagnosticFile,
  getDiagnosticSignedUrl,
  uploadDiagnosticFile,
  type DiagnosticFileRecord,
} from "@/services/doctorClinical";

interface DiagnosticUploaderPanelProps {
  patientId: string;
  files: DiagnosticFileRecord[];
  onUpdated: () => Promise<void>;
}

const RECORD_TYPES = [
  { value: "XRay", label: "Periapical X-ray" },
  { value: "CBCT", label: "OPG / CBCT Scan" },
  { value: "ClinicalReport", label: "Intraoral Photo" },
] as const;

export function DiagnosticUploaderPanel({
  patientId,
  files,
  onUpdated,
}: DiagnosticUploaderPanelProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [recordType, setRecordType] = useState<"XRay" | "CBCT" | "ClinicalReport">("XRay");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleFilePick = (file: File | null) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    if (!allowed.includes(file.type)) {
      setError("Only JPG, PNG, WEBP, or PDF files are allowed.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be 10 MB or less.");
      return;
    }
    setError(null);
    setSelectedFile(file);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^.]+$/, ""));
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError("Please select a diagnostic file to upload.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("recordType", recordType);
      formData.append("title", title.trim() || selectedFile.name);
      if (notes.trim()) formData.append("notes", notes.trim());

      await uploadDiagnosticFile(patientId, formData);
      setSelectedFile(null);
      setTitle("");
      setNotes("");
      await onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handlePreview = async (file: DiagnosticFileRecord) => {
    try {
      setError(null);
      const signedUrl = await getDiagnosticSignedUrl(file.id);
      setPreviewUrl(signedUrl);
      setPreviewTitle(file.title);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to open private file.");
    }
  };

  const handleDelete = async (recordId: string) => {
    try {
      setError(null);
      await deleteDiagnosticFile(recordId);
      await onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete file.");
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-[#0F2942]">Diagnostic Uploader</h2>
        <p className="text-xs text-slate-500">
          Upload Periapical X-rays, OPG images, or Intraoral Photos to private encrypted storage.
        </p>
      </div>

      <form onSubmit={handleUpload} className="mt-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Diagnostic Category
            </label>
            <select
              value={recordType}
              onChange={(e) => setRecordType(e.target.value as "XRay" | "CBCT" | "ClinicalReport")}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            >
              {RECORD_TYPES.map((rt) => (
                <option key={rt.value} value={rt.value}>
                  {rt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lower Right Periapical X-ray"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFilePick(e.dataTransfer.files?.[0] ?? null);
          }}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
            isDragging
              ? "border-[#0D9488] bg-[#F0FDFA]"
              : "border-slate-200 bg-slate-50 hover:border-[#0D9488]/60"
          }`}
        >
          <UploadCloud className="mb-2 h-6 w-6 text-[#0D9488]" />
          <p className="text-xs font-semibold text-[#0F2942]">
            {selectedFile ? selectedFile.name : "Drag & drop diagnostic file or click to browse"}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">JPG, PNG, WEBP, or PDF up to 10 MB</p>
          <input
            ref={inputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            className="hidden"
            onChange={(e) => handleFilePick(e.target.files?.[0] ?? null)}
          />
        </div>

        {error && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={uploading || !selectedFile}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-50"
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <UploadCloud className="h-3.5 w-3.5" />}
            Upload to Private Storage
          </button>
        </div>
      </form>

      {/* Uploaded Files */}
      <div className="mt-5 space-y-2">
        <h3 className="text-sm font-bold text-[#0F2942]">Diagnostic Records ({files.length})</h3>
        {files.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500">
            No diagnostic images uploaded yet.
          </p>
        ) : (
          files.map((file) => (
            <div
              key={file.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <FileImage className="h-4 w-4 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-[#0F2942]">{file.title}</p>
                  <p className="text-[11px] text-slate-500">
                    {file.recordType} • {new Date(file.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePreview(file)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(file.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50"
                  title="Delete record"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Signed URL Preview Modal */}
      {previewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
              <p className="text-sm font-bold text-[#0F2942]">{previewTitle}</p>
              <button
                type="button"
                onClick={() => setPreviewUrl(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {previewUrl.toLowerCase().includes(".pdf") ? (
              <iframe src={previewUrl} title={previewTitle} className="h-[65vh] w-full rounded-lg border" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt={previewTitle}
                className="max-h-[70vh] w-full rounded-lg object-contain bg-slate-950"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
