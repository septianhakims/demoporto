"use client";

import { useEffect, useRef, useState } from "react";

/** Copies the email to the clipboard — many people don't have a mail app set up for mailto: links. */
export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // older browsers / non-secure context fallback
      const input = document.createElement("textarea");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={copy} className={`btn btn--ghost btn--sm ${className}`} aria-live="polite">
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}
