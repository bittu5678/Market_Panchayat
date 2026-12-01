import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { ShieldAlert, ArrowLeft, BookOpen } from "lucide-react";

interface ImportantNotePageProps {
  onBackHome: () => void;
}

export const ImportantNotePage: React.FC<ImportantNotePageProps> = ({ onBackHome }) => {
  return (
    <main className="flex-1 bg-slate-50 dark:bg-[#060f21] relative overflow-hidden py-14 sm:py-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center transition-colors duration-300">
      {/* Subtle Decorative Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-amber-400/15 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl mx-auto">
        <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/90 border border-amber-400/50 dark:border-amber-500/35 shadow-xl dark:shadow-2xl shadow-amber-500/10 p-6 sm:p-10 lg:p-12 space-y-8">
          
          {/* Header Badge */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-400/15 border border-amber-300 dark:border-amber-400/40 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 block">
                  {STORE_CONFIG.brandName} · {STORE_CONFIG.brandHindi}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a1930] dark:text-white tracking-tight">
                  Important Note
                </h1>
              </div>
            </div>

            <span className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
              Disclaimer & Educational Notice
            </span>
          </div>

          {/* Exact Important Note Statement */}
          <div className="p-6 sm:p-8 rounded-2xl bg-amber-50/70 dark:bg-[#040b18] border border-amber-300 dark:border-amber-400/30 shadow-inner">
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0a1930] dark:text-white leading-relaxed text-center sm:text-left">
              {STORE_CONFIG.importantNote}
            </p>
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-500/20 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to {STORE_CONFIG.brandName}</span>
            </a>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Educational Practical Material by {STORE_CONFIG.brandName}</span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};
