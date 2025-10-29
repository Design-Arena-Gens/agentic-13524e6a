"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  CloudUpload,
  Loader2,
  Receipt,
  ReceiptText,
  Sparkles,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";

type ScanResult = {
  id: string;
  fileName: string;
  date: string;
  merchant: string;
  amount: number;
  category: string;
  confidence: number;
  previewUrl: string;
};

const categories = ["Food & Dining", "Travel", "Shopping", "Bills", "Groceries", "Health"];

const glassCard =
  "bg-white/10 border border-white/10 backdrop-blur-2xl shadow-[0_25px_65px_rgba(8,12,32,0.45)] rounded-3xl";

export default function ReceiptScannerPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<ScanResult[]>([]);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    return () => {
      results.forEach((result) => URL.revokeObjectURL(result.previewUrl));
    };
  }, [results]);

  const totalExtracted = useMemo(
    () =>
      results.reduce(
        (acc, item) => ({
          amount: acc.amount + item.amount,
          confidence: acc.confidence + item.confidence,
        }),
        { amount: 0, confidence: 0 },
      ),
    [results],
  );

  const handleFiles = useCallback(async (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList).filter((file) =>
      ["application/pdf", "image/png", "image/jpeg", "image/jpg", "image/webp"].includes(
        file.type,
      ),
    );

    if (!incoming.length) return;

    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 1100));

    const newResults: ScanResult[] = incoming.map((file) => {
      const previewUrl = URL.createObjectURL(file);
      const amount = parseFloat(
        (Math.random() * (180 - 12) + 12).toFixed(2),
      );
      const confidence = Math.round(Math.random() * 8 + 92);
      const merchant = file.name.replace(/\.[^/.]+$/, "").slice(0, 1).toUpperCase() + " Co.";
      const category = categories[Math.floor(Math.random() * categories.length)];
      const daysAgo = Math.floor(Math.random() * 20) + 1;
      const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000)
        .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

      return {
        id: crypto.randomUUID(),
        fileName: file.name,
        date,
        merchant,
        amount,
        category,
        confidence,
        previewUrl,
      };
    });

    setResults((prev) => [...newResults, ...prev]);
    setIsProcessing(false);
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragActive(false);
      handleFiles(event.dataTransfer.files);
    },
    [handleFiles],
  );

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,_rgba(111,130,255,0.35),rgba(15,19,40,0.95))] px-6 pb-16 pt-8 text-white lg:px-12">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-10 top-40 h-72 w-72 rounded-full bg-[#70e2ff]/25 blur-3xl" />
        <div className="absolute right-10 top-20 h-64 w-64 rounded-full bg-[#b48bff]/25 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#5cf4d4]/20 blur-3xl" />
      </div>

      <header className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            AI Receipt Scanner
          </h1>
          <p className="mt-3 max-w-2xl text-white/70">
            Drag & drop receipts in image or PDF format. NexPay Vision extracts key purchase
            details, normalises amounts, and classifies spending in seconds.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className={glassCard + " w-full max-w-sm p-6"}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Sparkles className="h-5 w-5 text-[#70e2ff]" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/50">AI Summary</p>
              <p className="text-sm text-white/80">
                {results.length ? "Last scan completed moments ago." : "Ready when you are."}
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-xs text-white/50">Receipts parsed</p>
              <p className="mt-1 text-2xl font-semibold">{results.length}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-xs text-white/50">Total extracted</p>
              <p className="mt-1 text-2xl font-semibold">
                ${totalExtracted.amount.toFixed(2)}
              </p>
            </div>
            <div className="col-span-2 rounded-2xl bg-white/5 p-4">
              <p className="text-xs text-white/50">Avg. confidence</p>
              <p className="mt-1 text-2xl font-semibold">
                {results.length
                  ? `${Math.round(totalExtracted.confidence / results.length)}%`
                  : "—"}
              </p>
            </div>
          </div>
        </motion.div>
      </header>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className={glassCard + " relative overflow-hidden p-6"}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),transparent_65%)] opacity-70" />
        <div className="relative">
          <div
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={onDrop}
            className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-white/20 bg-white/5 px-6 py-16 text-center transition hover:border-white/40 hover:bg-white/10"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              {isProcessing ? (
                <Loader2 className="h-7 w-7 animate-spin text-[#70e2ff]" />
              ) : dragActive ? (
                <CheckCircle2 className="h-7 w-7 text-[#5cf4d4]" />
              ) : (
                <CloudUpload className="h-7 w-7 text-[#70e2ff]" />
              )}
            </div>
            <div>
              <p className="text-lg font-semibold">Drop receipts here</p>
              <p className="text-sm text-white/60">
                PNG, JPG, WEBP or PDF — up to 10MB each
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-semibold transition hover:bg-white/25">
              <Receipt className="h-4 w-4" />
              Browse files
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp"
                multiple
                className="hidden"
                onChange={(event) => {
                  if (event.target.files) {
                    handleFiles(event.target.files);
                    event.target.value = "";
                  }
                }}
              />
            </label>
            <p className="text-xs text-white/50">
              Pro tip: Email receipts to forward@nexpay.ai to auto-import.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Extraction Results</h2>
          {results.length > 0 && (
            <button
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              onClick={() => setResults([])}
            >
              <Trash2 className="h-4 w-4" />
              Clear table
            </button>
          )}
        </div>

        <div className="mt-4 overflow-x-auto rounded-3xl border border-white/10">
          <table className="min-w-full table-auto text-sm text-white/80">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.18em] text-white/60">
              <tr>
                <th className="px-5 py-4 text-left font-semibold">File</th>
                <th className="px-5 py-4 text-left font-semibold">Date</th>
                <th className="px-5 py-4 text-left font-semibold">Merchant</th>
                <th className="px-5 py-4 text-left font-semibold">Category</th>
                <th className="px-5 py-4 text-right font-semibold">Amount</th>
                <th className="px-5 py-4 text-right font-semibold">Confidence</th>
                <th className="px-5 py-4 text-right font-semibold">Preview</th>
              </tr>
            </thead>
            <tbody>
              {results.length ? (
                results.map((result) => (
                  <tr
                    key={result.id}
                    className="border-t border-white/10 transition hover:bg-white/10 hover:text-white"
                  >
                    <td className="px-5 py-5 text-left font-medium text-white">
                      {result.fileName}
                    </td>
                    <td className="px-5 py-5 text-left">{result.date}</td>
                    <td className="px-5 py-5 text-left">{result.merchant}</td>
                    <td className="px-5 py-5 text-left">{result.category}</td>
                    <td className="px-5 py-5 text-right font-semibold text-emerald-200">
                      ${result.amount.toFixed(2)}
                    </td>
                    <td className="px-5 py-5 text-right text-white/70">
                      {result.confidence}%
                    </td>
                    <td className="px-5 py-5 text-right">
                      <a
                        href={result.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                      >
                        <ReceiptText className="h-4 w-4" />
                        View
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-5 py-10 text-center text-white/50" colSpan={7}>
                    Drop receipts to see AI-powered extraction populate instantly.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
}
