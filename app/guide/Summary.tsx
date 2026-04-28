"use client";

import Link from "next/link";
import { STEPS, UI_TEXT, type Lang } from "./steps";

interface Props {
  answers: Record<string, string>;
  lang: Lang;
}

const BRAND: Record<Lang, string> = {
  en: "RongFang Care",
  zh: "栄芳关怀",
  ja: "栄芳ケア",
};

const LANG_FONT: Record<Lang, string> = {
  en: "var(--font-heading)",
  zh: "var(--font-zh)",
  ja: "var(--font-ja)",
};

export default function Summary({ answers, lang }: Props) {
  const steps = STEPS[lang];
  const ui = UI_TEXT[lang];
  const serifFont = LANG_FONT[lang];
  const isEn = lang === "en";

  const userName = answers["name"] || "—";
  const today = new Date().toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "ja" ? "ja-JP" : "en-GB",
    { year: "numeric", month: "long", day: "numeric" }
  );

  // Steps that appear in the PDF (skip welcome + closing feeling)
  const contentSteps = steps.filter(
    s => s.id !== "welcome" && s.sectionLabel
  );

  const handlePrint = () => window.print();

  return (
    <>
      {/* Print-only styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-page {
            background: white !important;
            color: black !important;
            padding: 0 !important;
          }
          .print-body {
            font-family: ${serifFont}, Georgia, serif;
            color: #111;
            max-width: 100%;
            margin: 0;
            padding: 40px 60px;
          }
          .print-header {
            border-bottom: 2px solid #111;
            padding-bottom: 20px;
            margin-bottom: 32px;
          }
          .print-brand {
            font-size: 11px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: #666;
            margin-bottom: 8px;
          }
          .print-title {
            font-size: 28px;
            font-weight: 500;
            margin-bottom: 8px;
          }
          .print-meta {
            font-size: 13px;
            color: #444;
            line-height: 1.8;
          }
          .print-subtitle {
            font-size: 12px;
            color: #666;
            margin-top: 12px;
            line-height: 1.7;
          }
          .print-section {
            margin-bottom: 28px;
            page-break-inside: avoid;
          }
          .print-section-label {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: #888;
            border-bottom: 1px solid #ddd;
            padding-bottom: 4px;
            margin-bottom: 10px;
          }
          .print-answer {
            font-size: 14px;
            line-height: 1.8;
            color: #111;
          }
          .print-disclaimer {
            background: #f5f5f5;
            border-left: 3px solid #ccc;
            padding: 14px 18px;
            font-size: 11px;
            color: #555;
            line-height: 1.7;
            margin: 32px 0;
            page-break-inside: avoid;
          }
          .print-next-steps {
            font-size: 12px;
            color: #444;
            margin-bottom: 32px;
            line-height: 1.7;
          }
          .print-sign-table {
            width: 100%;
            border-collapse: collapse;
            page-break-inside: avoid;
          }
          .print-sign-table td {
            padding: 16px 12px;
            border-top: 1px solid #ccc;
            font-size: 12px;
            color: #333;
            vertical-align: bottom;
          }
          .print-sign-label {
            width: 40%;
            font-size: 11px;
            color: #666;
          }
          .print-sign-line {
            border-bottom: 1px solid #999;
            min-width: 180px;
            display: inline-block;
            width: 55%;
          }
          .print-date-line {
            border-bottom: 1px solid #999;
            min-width: 80px;
            display: inline-block;
          }
        }

        @media screen {
          .print-only { display: none; }
        }
      `}</style>

      <div className="print-page min-h-screen bg-[var(--bg)]">
        {/* Screen header */}
        <div className="no-print flex items-center px-6 py-4 border-b border-[var(--border)]">
          <Link href="/" className="text-[var(--muted)] text-xs hover:text-[var(--cream)] transition-colors">
            {ui.back}
          </Link>
        </div>

        {/* Screen summary */}
        <div className="no-print flex-1 px-6 py-16">
          <div className="max-w-2xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-3">
              <p className="text-[var(--muted)] text-sm tracking-widest uppercase">
                {ui.pdfTitle}
              </p>
              <h1
                className="text-3xl text-[var(--cream)]"
                style={{ fontFamily: serifFont, fontStyle: isEn ? "italic" : "normal" }}
              >
                {ui.thankYou}
              </h1>
              <p className="text-[var(--muted)] text-sm leading-relaxed max-w-lg">
                {ui.thankYouSub}
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {contentSteps.map((step, i) => {
                const answer = answers[step.id];
                if (!answer || answer === "(skipped)") return null;
                return (
                  <div
                    key={step.id}
                    className="border-l-2 border-[var(--border)] pl-6 flex flex-col gap-2 animate-fade-up"
                    style={{ animationDelay: `${i * 60}ms`, opacity: 0, animationFillMode: "forwards" }}
                  >
                    <p className="text-[var(--muted)] text-xs uppercase tracking-widest">
                      {step.sectionLabel}
                    </p>
                    <p className="text-[var(--cream)] text-base leading-relaxed">{answer}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-[var(--border)]">
              <p className="text-[var(--muted)] text-xs leading-relaxed max-w-lg">
                {ui.pdfDisclaimer}
              </p>
              <div className="flex gap-4 mt-4 flex-wrap">
                <button
                  onClick={handlePrint}
                  className="px-6 py-3 bg-[var(--accent)] text-[var(--bg)] rounded-full text-sm font-medium hover:bg-[var(--cream)] transition-colors"
                >
                  {ui.downloadBtn}
                </button>
                <Link
                  href="/guide"
                  className="px-6 py-3 border border-[var(--border)] text-[var(--cream)] rounded-full text-sm hover:border-[var(--accent)] transition-colors"
                >
                  {ui.updateBtn}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Print-only document */}
        <div className="print-only print-body">
          <div className="print-header">
            <div className="print-brand">{BRAND[lang]}</div>
            <div className="print-title">{ui.pdfTitle}</div>
            <div className="print-meta">
              {contentSteps[0]?.sectionLabel && answers["name"]
                ? `${contentSteps[0].sectionLabel}: ${userName}`
                : userName}
              <br />
              {ui.pdfDate}: {today}
            </div>
            <div className="print-subtitle">{ui.pdfSubtitle}</div>
          </div>

          {/* Content sections */}
          {contentSteps.map(step => {
            const answer = answers[step.id];
            if (!answer || answer === "(skipped)") return null;
            return (
              <div key={step.id} className="print-section">
                <div className="print-section-label">{step.sectionLabel}</div>
                <div className="print-answer">{answer}</div>
              </div>
            );
          })}

          {/* Disclaimer */}
          <div className="print-disclaimer">{ui.pdfDisclaimer}</div>

          {/* Next steps */}
          <div className="print-next-steps">{ui.pdfNextSteps}</div>

          {/* Signature table */}
          <table className="print-sign-table">
            <tbody>
              {[
                [ui.pdfSignSelf],
                [ui.pdfSignWitness1],
                [ui.pdfSignWitness2],
              ].map(([label]) => (
                <tr key={label}>
                  <td className="print-sign-label">{label}</td>
                  <td>
                    <span className="print-sign-line" />
                  </td>
                  <td style={{ width: "20%", textAlign: "right" }}>
                    <span style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "4px" }}>
                      {ui.pdfSignDate}
                    </span>
                    <span className="print-date-line" style={{ width: "80px" }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
