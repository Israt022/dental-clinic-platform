"use client";

import React, { useState } from "react";
import { Download, Sun, X, ZoomIn, ZoomOut } from "lucide-react";
import type { DiagnosticRecord } from "@/services/patientRecords";

interface DiagnosticImageViewerProps {
  record: DiagnosticRecord;
  onClose: () => void;
}

export function DiagnosticImageViewer({
  record,
  onClose,
}: DiagnosticImageViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [brightness, setBrightness] = useState(100);

  const handleDownloadPdf = () => {
    if (!record.signedUrl) return;
    const win = window.open("", "_blank", "width=850,height=900");
    if (!win) return;
    win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${record.title}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f2942; padding: 28px; }
    .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 18px; }
    .muted { color: #64748b; font-size: 12px; }
    img { max-width: 100%; max-height: 75vh; border-radius: 8px; border: 1px solid #cbd5e1; }
  </style>
</head>
<body>
  <div class="header">
    <h1 style="margin:0;font-size:20px;">${record.title}</h1>
    <p class="muted">Type: ${record.recordType} • Recorded: ${new Date(record.recordedAt).toLocaleDateString()} • Uploaded by: ${record.uploadedBy?.name ?? "Clinic"}</p>
    ${record.description ? `<p style="font-size:13px;">${record.description}</p>` : ""}
  </div>
  <img src="${record.signedUrl}" alt="${record.title}" />
</body>
</html>`);
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl bg-white shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
          <div>
            <h3 className="text-sm font-bold text-[#0F2942]">{record.title}</h3>
            <p className="text-[11px] text-slate-500">
              {record.recordType} • {new Date(record.recordedAt).toLocaleDateString()} •{" "}
              {record.uploadedBy?.name ?? "Clinic"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-11 text-center text-xs font-semibold tabular-nums text-slate-700">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <div className="ml-2 flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1">
              <Sun className="h-3.5 w-3.5 text-amber-500" />
              <input
                type="range"
                min={50}
                max={150}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-20 accent-[#0D9488]"
                title="Brightness"
              />
            </div>

            {record.signedUrl && (
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-950 p-4">
          {!record.signedUrl ? (
            <p className="text-xs text-slate-300">
              Signed image URL unavailable. Please refresh to reload.
            </p>
          ) : record.mimeType === "application/pdf" ? (
            <iframe
              src={record.signedUrl}
              title={record.title}
              className="h-[70vh] w-full rounded-lg bg-white"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={record.signedUrl}
              alt={record.title}
              style={{
                transform: `scale(${zoom})`,
                filter: `brightness(${brightness}%)`,
              }}
              className="max-h-[70vh] rounded-lg object-contain transition-transform duration-150"
            />
          )}
        </div>
      </div>
    </div>
  );
}
