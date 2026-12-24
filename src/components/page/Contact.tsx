import { Download, Mail } from "lucide-react";
import { AvailabilityBadge } from "@/components/page/availability-badge";
import { ContactRows } from "@/components/page/contact-rows";
import { MagneticButton } from "@/components/page/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { emailHref, socials } from "@/data/socials";

const mailto = `${emailHref}?subject=${encodeURIComponent(socials.contact.subject)}`;
const headlineWords = socials.contact.headline.split(" ");
const accentWord = headlineWords.pop();
const headlineStart = headlineWords.join(" ");

const Contact = () => {
  return (
    <section id="contact" className="page-container py-16 md:py-24">
      <Reveal>
        <div className="spotlight-card relative overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent-glow/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 p-6 md:p-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {socials.contact.eyebrow}
              </p>
              <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight text-foreground">
                {headlineStart} <span className="text-accent">{accentWord}</span>
              </h2>
              <p className="mt-5 max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
                {socials.contact.message}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={mailto}
                  mode="link"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors duration-fast hover:bg-accent/85"
                >
                  <Mail className="size-4" />
                  Send an email
                </MagneticButton>
                <a
                  href={socials.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={socials.cvFileName}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-border bg-elevated px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-fast hover:bg-muted"
                >
                  Download CV
                  <Download className="size-4 text-accent" />
                </a>
              </div>

              <div className="mt-8">
                <AvailabilityBadge />
              </div>
            </div>

            <Reveal delay={0.08} className="min-w-0 lg:col-span-5 lg:self-center">
              <ContactRows />
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
