"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { STEPS, UI_TEXT, type Lang } from "./steps";
import Summary from "./Summary";

interface Message {
  role: "guide" | "user";
  text: string;
}

// ─── Typewriter ────────────────────────────────────────────────────────────
function useTypewriter(text: string, speed = 20) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!text) return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(iv); setDone(true); }
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);

  return { displayed, done };
}

// ─── Constants ─────────────────────────────────────────────────────────────
const LANG_FONT: Record<Lang, string> = {
  en: "var(--font-heading)",
  zh: "var(--font-zh)",
  ja: "var(--font-ja)",
};

const LANG_OPTIONS: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "zh", label: "中文" },
  { value: "ja", label: "日本語" },
];

const RESET_CONFIRM: Record<Lang, string> = {
  en: "Switching language will restart the conversation. Continue?",
  zh: "切换语言将重新开始对话，确认吗？",
  ja: "言語を切り替えると会話がリセットされます。よろしいですか？",
};

// Speech recognition language codes
const SPEECH_LANG: Record<Lang, string> = {
  en: "en-US",
  zh: "zh-CN",
  ja: "ja-JP",
};

// Mic UI strings
const MIC_TEXT = {
  en: { start: "Speak", stop: "Stop", listening: "Listening…" },
  zh: { start: "说话", stop: "停止", listening: "听着…" },
  ja: { start: "話す", stop: "止める", listening: "聞いています…" },
};

// ─── Main component ────────────────────────────────────────────────────────
export default function GuidePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [stepIndex, setStepIndex] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [inputEnabled, setInputEnabled] = useState(false);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Voice states
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  const steps = STEPS[lang];
  const ui = UI_TEXT[lang];
  const currentStep = steps[stepIndex];
  const serifFont = LANG_FONT[lang];
  const isEn = lang === "en";
  const mic = MIC_TEXT[lang];

  const { displayed, done } = useTypewriter(currentStep?.guideText ?? "");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // ── Detect speech support ──────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;
    setSpeechSupported(
      "SpeechRecognition" in window || "webkitSpeechRecognition" in window
    );
  }, []);

  // ── TTS: read question when typewriter finishes ────────────────────────
  useEffect(() => {
    if (!done || !voiceEnabled || typeof window === "undefined") return;
    const text = currentStep?.guideText;
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG[lang];
    utterance.rate = 0.88;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Cancel TTS + STT on language change ───────────────────────────────
  useEffect(() => {
    if (typeof window !== "undefined") window.speechSynthesis.cancel();
    recognitionRef.current?.abort();
    setIsListening(false);
  }, [lang]);

  // ── Cleanup on unmount ────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined") window.speechSynthesis.cancel();
      recognitionRef.current?.abort();
    };
  }, []);

  // ── Focus textarea when input opens ──────────────────────────────────
  useEffect(() => { if (done) setInputEnabled(true); }, [done]);
  useEffect(() => {
    if (inputEnabled && currentStep?.inputType === "text") {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [inputEnabled, currentStep]);

  // ── Auto-scroll ───────────────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, displayed]);

  // ── STT: toggle microphone ────────────────────────────────────────────
  const toggleListening = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;

    const recognition = new SR();
    recognition.lang = SPEECH_LANG[lang];
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((r: any) => r[0].transcript)
        .join("");
      setInput(transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [isListening, lang]);

  // ── Language switcher ─────────────────────────────────────────────────
  const resetConversation = useCallback((newLang: Lang) => {
    setLang(newLang);
    setStepIndex(0);
    setMessages([]);
    setInput("");
    setInputEnabled(false);
    setFinished(false);
    setAnswers({});
  }, []);

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value as Lang;
    if (newLang === lang) return;
    if (messages.length > 0) {
      if (!confirm(RESET_CONFIRM[lang])) { e.target.value = lang; return; }
    }
    resetConversation(newLang);
  };

  // ── Advance step ──────────────────────────────────────────────────────
  const advance = useCallback((answer: string) => {
    if (!answer.trim()) return;
    // stop any speech
    if (typeof window !== "undefined") window.speechSynthesis.cancel();
    recognitionRef.current?.stop();
    setIsListening(false);

    const newAnswers = { ...answers, [currentStep.id]: answer };
    setAnswers(newAnswers);
    setMessages(prev => [
      ...prev,
      { role: "guide", text: currentStep.guideText },
      { role: "user", text: answer },
    ]);
    setInput("");
    setInputEnabled(false);
    if (stepIndex + 1 >= steps.length) {
      setFinished(true);
    } else {
      setStepIndex(i => i + 1);
    }
  }, [answers, currentStep, stepIndex, steps.length]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim()) advance(input);
    }
  };

  const progress = Math.round((stepIndex / steps.length) * 100);

  if (finished) {
    return <Summary answers={answers} lang={lang} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">

      {/* ── Top bar ──────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] shrink-0">
        <Link
          href="/"
          className="text-[var(--muted)] text-xs hover:text-[var(--cream)] transition-colors"
        >
          {ui.back}
        </Link>

        <div className="flex items-center gap-4">
          {/* Language */}
          <div className="relative">
            <select
              value={lang}
              onChange={handleLangChange}
              className="appearance-none bg-[var(--surface)] border border-[var(--border)] text-[var(--cream)] text-xs rounded-lg px-3 py-1.5 pr-7 focus:outline-none focus:border-[var(--accent)] cursor-pointer hover:border-[var(--accent-dim)] transition-colors"
            >
              {LANG_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] text-xs">▾</span>
          </div>

          {/* TTS mute toggle */}
          <button
            onClick={() => {
              const next = !voiceEnabled;
              setVoiceEnabled(next);
              if (!next && typeof window !== "undefined") window.speechSynthesis.cancel();
            }}
            title={voiceEnabled ? "Mute voice" : "Enable voice"}
            className="text-base leading-none transition-opacity hover:opacity-80"
            style={{ opacity: voiceEnabled ? 1 : 0.35 }}
          >
            {voiceEnabled ? "🔊" : "🔇"}
          </button>

          {/* Progress */}
          <div className="flex items-center gap-2">
            <div className="h-1 w-28 bg-[var(--surface)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[var(--muted)] text-xs tabular-nums">
              {ui.stepOf(stepIndex, steps.length)}
            </span>
          </div>
        </div>
      </div>

      {/* ── Conversation area ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-6 py-12">
        <div className="max-w-2xl mx-auto flex flex-col gap-10">

          {/* Past exchanges */}
          {messages.map((m, i) =>
            m.role === "guide" ? (
              <p
                key={i}
                className="text-[var(--cream)] text-xl leading-relaxed whitespace-pre-line animate-fade-in"
                style={{ fontFamily: serifFont, fontStyle: isEn ? "italic" : "normal" }}
              >
                {m.text}
              </p>
            ) : (
              <div key={i} className="flex justify-end animate-fade-in">
                <p className="text-[var(--muted)] text-base leading-relaxed max-w-lg text-right bg-[var(--surface)] px-5 py-3 rounded-2xl rounded-tr-sm">
                  {m.text}
                </p>
              </div>
            )
          )}

          {/* Current question */}
          <div className="flex flex-col gap-8">
            <p
              className={`text-[var(--cream)] text-xl leading-relaxed whitespace-pre-line${!done ? " cursor-blink" : ""}`}
              style={{ fontFamily: serifFont, fontStyle: isEn ? "italic" : "normal" }}
            >
              {displayed}
            </p>

            {inputEnabled && (
              <div className="animate-fade-up">

                {/* ── Choice type ────────────────────────────────────── */}
                {currentStep.inputType === "choice" ? (
                  <div className="flex flex-col gap-3">
                    {currentStep.choices?.map(c => (
                      <button
                        key={c}
                        onClick={() => advance(c)}
                        className="text-left px-5 py-4 border border-[var(--border)] rounded-xl text-[var(--cream)] text-sm leading-relaxed hover:border-[var(--accent)] hover:bg-[var(--surface)] transition-all duration-200"
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                ) : (

                  /* ── Text type ─────────────────────────────────────── */
                  <div className="flex flex-col gap-3">
                    <div className="relative">
                      <textarea
                        ref={inputRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={isListening ? mic.listening : currentStep.placeholder}
                        rows={3}
                        className={`w-full bg-[var(--surface)] text-[var(--cream)] placeholder:text-[var(--muted)] border rounded-xl px-5 py-4 text-sm leading-relaxed resize-none focus:outline-none transition-colors ${
                          isListening
                            ? "border-[var(--accent)] placeholder:text-[var(--accent)]"
                            : "border-[var(--border)] focus:border-[var(--accent)]"
                        }`}
                      />
                      {/* Listening pulse ring */}
                      {isListening && (
                        <span className="absolute top-3 right-3 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      {/* Status hint */}
                      <span className="text-[var(--muted)] text-xs">
                        {isListening ? mic.listening : ui.enterHint}
                      </span>

                      <div className="flex gap-2 items-center">
                        {/* Skip */}
                        <button
                          onClick={() => advance("—")}
                          className="px-4 py-2 border border-[var(--border)] text-[var(--muted)] rounded-full text-xs hover:border-[var(--accent-dim)] transition-colors"
                        >
                          {lang === "zh" ? "跳过" : lang === "ja" ? "スキップ" : "Skip"}
                        </button>

                        {/* Mic button — only shown if browser supports STT */}
                        {speechSupported && (
                          <button
                            onClick={toggleListening}
                            title={isListening ? mic.stop : mic.start}
                            className={`flex items-center gap-1.5 px-4 py-2 border rounded-full text-xs font-medium transition-all duration-200 ${
                              isListening
                                ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--surface)]"
                                : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent-dim)] hover:text-[var(--cream)]"
                            }`}
                          >
                            <span>{isListening ? "⏹" : "🎤"}</span>
                            <span>{isListening ? mic.stop : mic.start}</span>
                          </button>
                        )}

                        {/* Continue */}
                        <button
                          onClick={() => advance(input)}
                          disabled={!input.trim()}
                          className="px-5 py-2 bg-[var(--accent)] text-[var(--bg)] rounded-full text-xs font-medium hover:bg-[var(--cream)] transition-colors disabled:opacity-30"
                        >
                          {ui.continueBtn}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
