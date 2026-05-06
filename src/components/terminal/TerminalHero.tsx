"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { bio, heroSkillsPreview, site } from "@/content/portfolio";
import {
  COMMANDS,
  SUGGESTIONS,
  parseCommand,
  type CommandOutput,
  type TerminalLine,
} from "@/lib/terminal-commands";
import { AnimatedOutput } from "./AnimatedOutput";

/* ── Types ─────────────────────────────────────────────── */

type HistoryEntry = {
  id: number;
  cmd: string;
  output: CommandOutput;
};

type Phase = "booting" | "ready";

/* ── Typewriter for command text ────────────────────────── */

function useTypewriter(texts: string[], speed = 42, interPause = 360) {
  const [displayed, setDisplayed] = useState<string[]>(() => texts.map(() => ""));
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const buf = texts.map(() => "");

    async function run() {
      for (let i = 0; i < texts.length; i++) {
        for (let j = 0; j <= texts[i].length; j++) {
          if (cancelled) return;
          buf[i] = texts[i].slice(0, j);
          setDisplayed([...buf]);
          await sleep(speed);
        }
        if (i < texts.length - 1) await sleep(interPause);
      }
      if (!cancelled) setDone(true);
    }

    run();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { displayed, done };
}

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

/* ── Intro output lines ─────────────────────────────────── */

const WHOAMI_LINES: TerminalLine[] = [
  { kind: "kv", key: "name",     value: `"${site.name}"` },
  { kind: "kv", key: "role",     value: `"${site.tagline}"`, valCls: "tc-accent" },
  { kind: "kv", key: "stack",    value: `"${heroSkillsPreview.join(" · ")}"` },
  { kind: "kv", key: "location", value: '"Argentina 🇦🇷"' },
];

const ABOUT_LINES: TerminalLine[] = [
  { kind: "type", text: bio, cls: "tc-soft" },
];

/* ── Main component ─────────────────────────────────────── */

export function TerminalHero() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const entryIdRef = useRef(0);

  /* Skip refs — each AnimatedOutput registers its skip fn here */
  const activeSkipRef = useRef<(() => void) | null>(null);

  const [phase, setPhase] = useState<Phase>("booting");
  const [showWhoami, setShowWhoami] = useState(false);
  const [whoamiDone, setWhoamiDone] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [aboutDone, setAboutDone] = useState(false);

  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [animatingId, setAnimatingId] = useState<number | null>(null);

  const CMD_TEXTS = ["whoami", "cat about.txt"];
  const { displayed, done: typingDone } = useTypewriter(CMD_TEXTS, 42, 360);

  /* Show intro outputs once each command text finishes typing */
  useEffect(() => {
    if (displayed[0] === CMD_TEXTS[0]) setShowWhoami(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed[0]]);

  useEffect(() => {
    if (whoamiDone && displayed[1] === CMD_TEXTS[1]) setShowAbout(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed[1], whoamiDone]);

  /* Go interactive once the full intro is done */
  useEffect(() => {
    if (!aboutDone) return;
    const t = setTimeout(() => setPhase("ready"), 400);
    return () => clearTimeout(t);
  }, [aboutDone]);

  /* Also go interactive if all typing finished but animations are slow */
  useEffect(() => {
    if (!typingDone) return;
    const t = setTimeout(() => {
      if (phase === "booting") setPhase("ready");
    }, 3000);
    return () => clearTimeout(t);
  }, [typingDone, phase]);

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history, phase, showWhoami, showAbout]);

  /* Focus input on section click */
  const focusInput = useCallback(() => {
    if (phase === "ready") inputRef.current?.focus();
  }, [phase]);

  /* Execute a command */
  const runCommand = useCallback((raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    /* Skip any running animation first */
    activeSkipRef.current?.();

    const output = parseCommand(trimmed);

    if (output.kind === "clear") {
      setHistory([]);
      setCmdHistory((h) => [trimmed, ...h]);
      setHistIdx(-1);
      setInputVal("");
      return;
    }

    if (output.kind === "open-url") {
      setTimeout(() => window.open(output.url, "_blank", "noopener,noreferrer"), 250);
    }

    const id = ++entryIdRef.current;
    setHistory((h) => [...h, { id, cmd: trimmed, output }]);
    setAnimatingId(id);
    setCmdHistory((h) => [trimmed, ...h]);
    setHistIdx(-1);
    setInputVal("");
  }, []);

  const onSuggestion = useCallback(
    (cmd: string) => {
      inputRef.current?.focus();
      runCommand(cmd);
    },
    [runCommand],
  );

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      /* Skip running animation on any printable key or Enter (except nav keys) */
      if (
        animatingId !== null &&
        !["ArrowUp", "ArrowDown", "Tab", "Escape"].includes(e.key)
      ) {
        activeSkipRef.current?.();
      }

      if (e.key === "Enter") {
        runCommand(inputVal);
        return;
      }
      if (e.key === "Escape") {
        activeSkipRef.current?.();
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setHistIdx((i) => {
          const next = Math.min(i + 1, cmdHistory.length - 1);
          setInputVal(cmdHistory[next] ?? "");
          return next;
        });
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHistIdx((i) => {
          const next = Math.max(i - 1, -1);
          setInputVal(next === -1 ? "" : (cmdHistory[next] ?? ""));
          return next;
        });
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const val = inputVal.trim();
        if (!val) return;
        const candidates = [
          ...SUGGESTIONS.map((s) => s.cmd),
          ...Object.keys(COMMANDS),
        ];
        const match = candidates.find((c) => c.startsWith(val) && c !== val);
        if (match) setInputVal(match);
        return;
      }
      if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        setHistory([]);
      }
    },
    [inputVal, cmdHistory, runCommand, animatingId],
  );

  return (
    <section
      id="home"
      className="hero-home"
      aria-label="Terminal interactiva de portfolio"
      onClick={focusInput}
    >
      <div className="section-wrap">
        {/* macOS-style window bar */}
        <div className="terminal-bar" aria-hidden>
          <div className="terminal-dot" style={{ background: "#ff5f57" }} />
          <div className="terminal-dot" style={{ background: "#febc2e" }} />
          <div className="terminal-dot" style={{ background: "#28c840" }} />
          <span className="tc-window-title">lautaro@portfolio:~</span>
        </div>

        <div className="tc-body">
          {/* ── Intro: whoami ─────────────────────────── */}
          <div className="tc-prompt-line">
            <span className="tc-ps1">$ </span>
            <span className="tc-typed">{displayed[0]}</span>
            {!showWhoami && phase === "booting" && (
              <span className="tc-cursor-inline" aria-hidden />
            )}
          </div>

          {showWhoami && (
            <AnimatedOutput
              lines={WHOAMI_LINES}
              charSpeed={14}
              lineDelay={55}
              onDone={() => setWhoamiDone(true)}
              skipRef={activeSkipRef}
            />
          )}

          {/* ── Intro: cat about.txt ──────────────────── */}
          {whoamiDone && (
            <>
              <div className="tc-prompt-line tc-spacer-top">
                <span className="tc-ps1">$ </span>
                <span className="tc-typed">{displayed[1]}</span>
                {!showAbout && phase === "booting" && (
                  <span className="tc-cursor-inline" aria-hidden />
                )}
              </div>

              {showAbout && (
                <AnimatedOutput
                  lines={ABOUT_LINES}
                  charSpeed={12}
                  lineDelay={50}
                  onDone={() => setAboutDone(true)}
                  skipRef={activeSkipRef}
                />
              )}
            </>
          )}

          {/* ── Command history ───────────────────────── */}
          {history.map((entry) => (
            <div key={entry.id} className="tc-history-entry">
              <div className="tc-prompt-line tc-spacer-top">
                <span className="tc-ps1">$ </span>
                <span className="tc-typed">{entry.cmd}</span>
              </div>
              {entry.output.kind === "open-url" ? (
                <div className="tc-line tc-accent">
                  → opening <strong>{entry.output.label}</strong> in new tab…
                </div>
              ) : entry.output.kind === "lines" && entry.output.lines.length > 0 ? (
                <AnimatedOutput
                  key={entry.id}
                  lines={entry.output.lines}
                  charSpeed={14}
                  lineDelay={60}
                  onDone={() =>
                    setAnimatingId((cur) => (cur === entry.id ? null : cur))
                  }
                  skipRef={entry.id === animatingId ? activeSkipRef : undefined}
                />
              ) : null}
            </div>
          ))}

          {/* ── Interactive prompt ────────────────────── */}
          {phase === "ready" && (
            <div className="tc-spacer-top">
              <div className="tc-prompt-line tc-prompt-active">
                <label htmlFor={inputId} className="tc-ps1">$ </label>
                <input
                  id={inputId}
                  ref={inputRef}
                  autoFocus
                  className="tc-input"
                  value={inputVal}
                  onChange={(e) => {
                    setInputVal(e.target.value);
                    setHistIdx(-1);
                  }}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-label="Ingresá un comando"
                  placeholder="escribí un comando o elegí una sugerencia…"
                />
              </div>

              <div
                className="tc-suggestions"
                role="group"
                aria-label="Sugerencias"
              >
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.cmd}
                    type="button"
                    className="tc-chip"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSuggestion(s.cmd);
                    }}
                    title={s.cmd}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} aria-hidden />
        </div>
      </div>
    </section>
  );
}
