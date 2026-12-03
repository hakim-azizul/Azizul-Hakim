"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useCopyEmail } from "@/components/page/copy-email-button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { socials } from "@/data/socials";

const rowClass =
  "group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-surface p-4 hover:border-accent";
const iconClass =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent";
const labelClass = "block font-mono text-[11px] uppercase tracking-wider text-muted-foreground";

/** Three tappable contact rows: copy-email button plus two real links. */
export function ContactRows() {
  const { copied, copyEmail } = useCopyEmail();

  return (
    <div className="grid min-w-0 gap-3">
      <button
        type="button"
        onClick={copyEmail}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className={`focus-ring ${rowClass} w-full text-left`}
      >
        <span className={iconClass}>
          <Mail className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={labelClass}>Email</span>
          <span className="block min-w-0 break-all text-sm text-foreground">
            {socials.email}
          </span>
        </span>
        <span className="shrink-0 text-accent transition-transform duration-fast group-hover:translate-x-0.5">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </span>
      </button>

      <a
        href={socials.github.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open GitHub profile (opens in a new tab)"
        className={rowClass}
      >
        <span className={iconClass}>
          <GithubIcon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={labelClass}>GitHub</span>
          <span className="block min-w-0 truncate text-sm text-foreground">
            {socials.github.handle}
          </span>
        </span>
        <ArrowUpRight
          className="size-4 shrink-0 text-accent transition-transform duration-fast group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>

      <a
        href={socials.linkedin.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open LinkedIn profile (opens in a new tab)"
        className={rowClass}
      >
        <span className={iconClass}>
          <LinkedinIcon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={labelClass}>LinkedIn</span>
          <span className="block min-w-0 break-all text-sm text-foreground">
            {socials.linkedin.handle}
          </span>
        </span>
        <ArrowUpRight
          className="size-4 shrink-0 text-accent transition-transform duration-fast group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
