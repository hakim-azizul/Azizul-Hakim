"use client";

import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { useCallback, useEffect, useState } from "react";
import { socials } from "@/data/socials";

/** Shared copy behaviour: toast + a two-second "copied" state. */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      toast.success("Email copied");
    } catch {
      toast.error("Unable to copy email");
    }
  }, []);

  return { copied, copyEmail };
}

/** Compact icon button used in the hero. */
export function CopyEmailButton() {
  const { copied, copyEmail } = useCopyEmail();

  return (
    <button
      type="button"
      onClick={copyEmail}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="focus-ring flex size-10 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors duration-fast hover:bg-muted"
    >
      {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
    </button>
  );
}
