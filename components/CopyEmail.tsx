"use client";

import { useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="sketch inline-grid px-3 py-1 text-center text-base font-semibold transition-transform duration-150 ease-out active:scale-[0.97] hover:[--sketch-fill:var(--color-peach)]"
    >
      {/* The invisible longest label holds the width, so the button never resizes. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        Copy email
      </span>
      <span aria-live="polite" className="col-start-1 row-start-1">
        {copied ? "Copied" : "Copy email"}
      </span>
    </button>
  );
}
