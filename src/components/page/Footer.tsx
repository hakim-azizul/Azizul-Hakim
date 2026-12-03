import { Code2, Heart } from "lucide-react";
import { BackToTop } from "@/components/page/back-to-top";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { socials } from "@/data/socials";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-background py-8">
      <div className="page-container grid grid-cols-1 gap-4 md:grid-cols-3 md:items-center">
        <p className="min-w-0 text-xs text-muted-foreground md:text-sm">
          © {year} Azizul Hakim
        </p>

        <div className="min-w-0 space-y-1 text-xs text-muted-foreground md:text-center md:text-sm">
          <p className="flex items-center gap-1.5 font-medium text-foreground/70 md:justify-center">
            <Code2 className="size-4 shrink-0 text-accent" aria-hidden="true" />
            Full-Stack Developer
          </p>
          <p className="flex items-center gap-1.5 md:justify-center">
            Built with Next.js &amp; Tailwind CSS
            <Heart className="size-3.5 shrink-0 fill-current text-accent" aria-label="Made with love" />
          </p>
        </div>

        <div className="flex min-w-0 items-center gap-3 md:justify-end">
          <a
            href={socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile (opens in a new tab)"
            className="focus-ring flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-fast hover:text-accent"
          >
            <GithubIcon className="size-4" aria-hidden="true" />
          </a>
          <a
            href={socials.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile (opens in a new tab)"
            className="focus-ring flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-fast hover:text-accent"
          >
            <LinkedinIcon className="size-4" aria-hidden="true" />
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
