"use client";

import { useState } from "react";
import { Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReportExport({
  filename,
  summary,
}: {
  filename: string;
  summary: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  function handleDownload() {
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Button type="button" variant="secondary" onClick={handleCopy}>
        <Copy className="h-4 w-4" />
        {copied ? "Copied" : "Copy summary"}
      </Button>
      <Button type="button" variant="outline" onClick={handleDownload}>
        <Download className="h-4 w-4" />
        Download .txt
      </Button>
    </div>
  );
}
