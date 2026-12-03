"use client";

import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { socials } from "@/data/socials";

/** Copies the shared email address and confirms with a sonner toast. */
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      toast.success("Email copied");
    } catch {
      toast.error("Unable to copy email");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="focus-ring flex size-10 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors duration-fast hover:bg-muted"
    >
      {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
    </button>
  );
}
