import { useRef, useState } from "react";
import { AlertTriangle, Sparkles, ChevronDown } from "lucide-react";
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
  const [safetyOpen, setSafetyOpen] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const anyUrgent = urgentChecks.some(Boolean);

  const [pending, setPending] = useState(false);

  const handleDecode = () => {
    setPending(true);
    setResult(null);
    const r =
      selected != null
        ? decodeFromBehavior(selected)
        : text.trim().length > 0
        ? decodeFromText(text)
        : decodeFromBehavior("general" as BehaviorKey);
    window.setTimeout(() => {
      setResult(r);
      setPending(false);
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, 350);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-2xl px-5 py-14 sm:py-24">
        {/* Header */}
        <header className="mb-12 text-center sm:mb-16">
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            Behavior Decoder
          </h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
            What's happening right now?
          </p>
        </header>

        {/* Input */}
        <section className="mb-10 sm:mb-12">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: She keeps asking where her purse is and getting upset…"
            className="min-h-[128px] resize-none rounded-3xl border-border/60 bg-card p-6 text-base shadow-card placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40"
            aria-label="Describe the behavior"
          />
        </section>

        {/* Quick behavior buttons */}
        <section className="mb-12 sm:mb-14">
          <div className="flex flex-wrap gap-3 sm:gap-3.5">
            {BEHAVIORS.map((b) => {
              const active = selected === b.key;
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setSelected(active ? null : b.key)}
                  className={cn(
                    "min-h-[52px] rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-200 sm:text-[15px]",
                    "active:scale-[0.97] hover:-translate-y-0.5",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                      : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent/60 hover:shadow-card"
                  )}
                  aria-pressed={active}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Safety check — collapsible, secondary */}
        <section className="mb-12">
          <button
            type="button"
            onClick={() => setSafetyOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-2xl border border-border/50 bg-card/50 px-5 py-3.5 text-left text-sm text-muted-foreground transition-colors hover:bg-card"
            aria-expanded={safetyOpen}
          >
            <span className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 text-warning" aria-hidden />
              Safety check (optional)
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                safetyOpen && "rotate-180"
              )}
              aria-hidden
            />
          </button>

          {safetyOpen && (
            <div className="mt-3 animate-fade-in rounded-2xl border border-warning/25 bg-warning-soft p-5">
              <ul className="space-y-1.5">
                {URGENT_QUESTIONS.map((q, i) => (
                  <li key={q}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-card/60">
                      <Checkbox
                        checked={urgentChecks[i]}
                        onCheckedChange={(v) =>
                          setUrgentChecks((prev) =>
                            prev.map((x, idx) => (idx === i ? Boolean(v) : x))
                          )
                        }
                        className="h-5 w-5 rounded-md border-warning/50 data-[state=checked]:bg-warning data-[state=checked]:border-warning"
                      />
                      <span className="text-sm text-foreground">{q}</span>
                    </label>
                  </li>
                ))}
              </ul>

              {anyUrgent && (
                <div className="mt-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-foreground">
                  <strong className="block text-destructive">
                    This may need urgent medical attention.
                  </strong>
                  Consider contacting a doctor or emergency services.
                </div>
              )}
            </div>
          )}
        </section>

        {/* Decode button */}
        <section className="mb-14">
          <Button
            onClick={handleDecode}
            disabled={pending}
            className="h-[68px] w-full rounded-2xl bg-primary text-lg font-semibold text-primary-foreground shadow-soft transition-all hover:bg-primary/90 hover:shadow-soft active:scale-[0.99] disabled:opacity-90"
          >
            {pending ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground/80" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground/80 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground/80 [animation-delay:300ms]" />
              </span>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" aria-hidden />
                Get Help Now
              </>
            )}
          </Button>
        </section>

        {/* Result */}
        {result && (
          <section
            ref={resultRef}
            key={result.label}
            className="animate-fade-in space-y-5 scroll-mt-6"
          >
            <h2 className="px-1 font-display text-2xl font-semibold tracking-tight text-foreground">
              {result.label}
            </h2>

            <ResultCard tone="why" title="Why this may be happening" items={result.why} />
            <ResultCard tone="dont" title="What NOT to do" items={result.dont} />
            <ResultCard tone="say" title="What to say" items={result.say} />
            <ResultCard tone="try" title="What to try next" items={result.tryNext} />

            <p className="px-2 pt-4 text-center text-xs text-muted-foreground">
              General guidance only — not medical advice.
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
        "rounded-3xl border p-6 shadow-card sm:p-7",
        toneStyles[tone]
      )}
    >
      <h3 className={cn("mb-4 font-display text-lg font-semibold sm:text-xl", toneLabel[tone])}>
        {title}
      </h3>
      <ul className="space-y-3">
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
