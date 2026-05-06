"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TerminalLine } from "@/lib/terminal-commands";

type Props = {
  lines: TerminalLine[];
  charSpeed?: number;
  lineDelay?: number;
  onDone?: () => void;
  /** Ref so the parent can imperatively skip the animation */
  skipRef?: React.RefObject<(() => void) | null>;
};

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

/** Returns the "typeable" text of a line (used to count chars to animate) */
function lineText(l: TerminalLine): string {
  if (l.kind === "type") return l.text;
  if (l.kind === "kv") return l.value;
  return "";
}

/** Whether a line should animate char-by-char or appear instantly */
function isInstant(l: TerminalLine) {
  return l.kind === "blank" || l.kind === "divider" || l.kind === "comment";
}

export function AnimatedOutput({ lines, charSpeed = 16, lineDelay = 65, onDone, skipRef }: Props) {
  /**
   * lineIdx: lines 0..(lineIdx-1) are fully rendered.
   *          line lineIdx is being typed (or still hidden if charIdx=0).
   *          lines (lineIdx+1).. are hidden.
   * charIdx: how many chars of line[lineIdx]'s text are shown.
   */
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const finishedRef = useRef(false);
  const cancelRef = useRef(false);

  const skip = useCallback(() => {
    if (finishedRef.current) return;
    cancelRef.current = true;
    finishedRef.current = true;
    setLineIdx(lines.length);
    setCharIdx(0);
    onDone?.();
  }, [lines.length, onDone]);

  /* Expose skip to parent via ref */
  useEffect(() => {
    if (skipRef) (skipRef as React.MutableRefObject<(() => void) | null>).current = skip;
    return () => {
      if (skipRef) (skipRef as React.MutableRefObject<(() => void) | null>).current = null;
    };
  }, [skip, skipRef]);

  useEffect(() => {
    if (lines.length === 0) {
      finishedRef.current = true;
      onDone?.();
      return;
    }

    cancelRef.current = false;
    finishedRef.current = false;
    setLineIdx(0);
    setCharIdx(0);

    async function run() {
      for (let i = 0; i < lines.length; i++) {
        if (cancelRef.current) return;

        const l = lines[i];

        if (isInstant(l)) {
          setLineIdx(i + 1);
          await sleep(32);
          continue;
        }

        const text = lineText(l);

        /* Start revealing this line */
        if (!cancelRef.current) {
          setLineIdx(i);
          setCharIdx(0);
        }

        for (let c = 1; c <= text.length; c++) {
          if (cancelRef.current) return;
          setCharIdx(c);
          await sleep(charSpeed);
        }

        if (!cancelRef.current) setLineIdx(i + 1);
        await sleep(lineDelay);
      }

      if (!cancelRef.current && !finishedRef.current) {
        finishedRef.current = true;
        onDone?.();
      }
    }

    run();

    return () => {
      cancelRef.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines]);

  return (
    <div
      className="tc-animated-block"
      onClick={skip}
      title="Click para omitir la animación"
      role="region"
      aria-label="Salida del comando"
    >
      {lines.map((l, i) => {
        const hidden = i > lineIdx;
        if (hidden) return null;

        const fullyDone = i < lineIdx;
        const isTypingLine = i === lineIdx;

        if (l.kind === "blank") {
          return <div key={i} className="tc-blank" aria-hidden />;
        }

        if (l.kind === "divider") {
          return (
            <div key={i} className="tc-divider-line" aria-hidden>
              {"─".repeat(42)}
            </div>
          );
        }

        if (l.kind === "comment") {
          return (
            <div key={i} className="tc-line tc-comment-line">
              <span className="tc-comment-prefix">{"// "}</span>
              {l.text}
            </div>
          );
        }

        if (l.kind === "type") {
          const shown = fullyDone ? l.text : l.text.slice(0, charIdx);
          return (
            <div key={i} className={`tc-line ${l.cls ?? "tc-soft"}`}>
              {shown}
              {isTypingLine && <span className="tc-cursor-inline" aria-hidden />}
            </div>
          );
        }

        if (l.kind === "kv") {
          const shownVal = fullyDone ? l.value : l.value.slice(0, charIdx);
          return (
            <div key={i} className="tc-line tc-kv-line">
              <span className="tc-kv-key">{l.key}</span>
              <span className="tc-kv-sep">{"  "}</span>
              <span className={l.valCls ?? "tc-val"}>
                {shownVal}
                {isTypingLine && <span className="tc-cursor-inline" aria-hidden />}
              </span>
            </div>
          );
        }

        return null;
      })}

      {!finishedRef.current && lineIdx < lines.length && (
        <div className="tc-skip-hint" aria-hidden>
          — click to skip —
        </div>
      )}
    </div>
  );
}
