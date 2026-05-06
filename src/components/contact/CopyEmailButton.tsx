"use client";

import { useCallback, useId, useState } from "react";

type Props = {
  email: string;
};

export function CopyEmailButton({ email }: Props) {
  const toastId = useId();
  const [open, setOpen] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setOpen(true);
      window.setTimeout(() => setOpen(false), 2200);
    } catch {
      /* ignore */
    }
  }, [email]);

  return (
    <>
      <button
        type="button"
        className="email-copy"
        onClick={copy}
        aria-label="Copiar correo al portapapeles"
      >
        <svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        Copy email to clipboard
      </button>
      <div
        id={toastId}
        className={`copy-toast${open ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        Copied to clipboard!
      </div>
    </>
  );
}
