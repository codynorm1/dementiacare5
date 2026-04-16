import { useMemo, useRef, useState } from "react";
import { AlertTriangle, HeartHandshake, Sparkles, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  BEHAVIORS,
  BehaviorKey,
  DecoderResult,
  URGENT_QUESTIONS,
  decodeFromBehavior,
  decodeFromText,
} from "@/lib/decoder";
import { cn } from "@/lib/utils";

const Index = () => {
  const [text, setText] = useState("");
  const [selected, setSelected] = useState<BehaviorKey | null>(null);
  const [urgentChecks, setUrgentChecks] = useState<boolean[]>(
    URGENT_QUESTIONS.map(() => false)
  );
  const [result, setResult] = useState<DecoderResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const anyUrgent = urgentChecks.some(Boolean);

  const handleDecode = () => {
    const r =
      selected != null
        ? decodeFromBehavior(selected)
        : text.trim().length > 0
        ? decodeFromText(text)
        : decodeFromBehavior("general" as BehaviorKey);
    setResult(r);
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleReset = () => {
    setText("");
    setSelected(null);
    setUrgentChecks(URGENT_QUESTIONS.map(() => false));
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
        {/* Header */}
        <header className="mb-8 text-center sm:mb-12">
          <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <HeartHandshake className="h-6 w-6" aria-hidden />
          </div>
          <h1 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            What's happening right now?
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
            Describe what your loved one is doing and get instant, calm guidance.
          </p>
        </header>

        {/* Input */}
        <section className="mb-6">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: She keeps asking where her purse is and getting upset…"
            className="min-h-[120px] resize-none rounded-3xl border-border/70 bg-card p-5 text-base shadow-card placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40"
            aria-label="Describe the behavior"
          />
        </section>

        {/* Quick behavior buttons */}
        <section className="mb-8">
          <p className="mb-3 px-1 text-sm font-medium text-muted-foreground">
            Or tap what's happening:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {BEHAVIORS.map((b) => {
              const active = selected === b.key;
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setSelected(active ? null : b.key)}
                  className={cn(
                    "min-h-[48px] rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                    "active:scale-[0.97]",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                      : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent/50"
                  )}
                  aria-pressed={active}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Urgent check */}
        <section className="mb-8 rounded-3xl border border-warning/30 bg-warning-soft p-5 shadow-card">
          <div className="mb-3 flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-warning" aria-hidden />
            <div>
              <h2 className="font-display text-lg font-semibold text-warning-soft-foreground">
                Quick safety check
              </h2>
              <p className="text-sm text-warning-soft-foreground/80">
                Tap any that are true right now.
              </p>
            </div>
          </div>
          <ul className="space-y-2.5">
            {URGENT_QUESTIONS.map((q, i) => (
              <li key={q}>
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-card/60 px-4 py-3 transition-colors hover:bg-card">
                  <Checkbox
                    checked={urgentChecks[i]}
                    onCheckedChange={(v) =>
                      setUrgentChecks((prev) =>
                        prev.map((x, idx) => (idx === i ? Boolean(v) : x))
                      )
                    }
                    className="h-5 w-5 rounded-md border-warning/50 data-[state=checked]:bg-warning data-[state=checked]:border-warning"
                  />
                  <span className="text-sm text-foreground sm:text-base">{q}</span>
                </label>
              </li>
            ))}
          </ul>

          {anyUrgent && (
            <div className="mt-4 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-foreground">
              <strong className="block text-destructive">
                This may need urgent medical attention.
              </strong>
              Consider contacting a doctor or emergency services depending on severity.
              You can still continue below for in-the-moment guidance.
            </div>
          )}
        </section>

        {/* Decode button */}
        <section className="mb-10">
          <Button
            onClick={handleDecode}
            className="h-16 w-full rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-soft transition-transform hover:bg-primary/90 active:scale-[0.99]"
          >
            <Sparkles className="mr-2 h-5 w-5" aria-hidden />
            Get Help Now
          </Button>
        </section>

        {/* Result */}
        {result && (
          <section ref={resultRef} className="space-y-4 scroll-mt-6">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display text-xl font-semibold text-foreground">
                {result.label}
              </h2>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Start over"
              >
                <RotateCcw className="h-4 w-4" /> Start over
              </button>
            </div>

            <ResultCard tone="why" title="Why it may be happening" items={result.why} />
            <ResultCard tone="dont" title="What NOT to do" items={result.dont} />
            <ResultCard tone="say" title="What to say" items={result.say} />
            <ResultCard tone="try" title="What to try next" items={result.tryNext} />

            <p className="px-2 pt-4 text-center text-xs text-muted-foreground">
              General guidance only — not medical advice. Trust your instincts and
              contact a clinician for medical concerns.
            </p>
          </section>
        )}
      </div>
    </main>
  );
};

const toneStyles: Record<string, string> = {
  why: "bg-accent/60 border-accent",
  dont: "bg-card border-destructive/20",
  say: "bg-card border-primary/25",
  try: "bg-card border-border",
};
const toneLabel: Record<string, string> = {
  why: "text-accent-foreground",
  dont: "text-destructive",
  say: "text-primary",
  try: "text-foreground",
};

function ResultCard({
  tone,
  title,
  items,
}: {
  tone: "why" | "dont" | "say" | "try";
  title: string;
  items: string[];
}) {
  return (
    <article
      className={cn(
        "rounded-3xl border p-5 shadow-card sm:p-6",
        toneStyles[tone]
      )}
    >
      <h3 className={cn("mb-3 font-display text-base font-semibold sm:text-lg", toneLabel[tone])}>
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-foreground sm:text-base">
            <span
              className={cn(
                "mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                tone === "dont" ? "bg-destructive/70" : "bg-primary/60"
              )}
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default Index;
