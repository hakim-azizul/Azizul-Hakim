import type { ComponentType } from "react";
import {
  SiCloudinary,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "@icons-pack/react-simple-icons";
import { ShieldCheck } from "lucide-react";
import type { SkillIconKey } from "@/data/skills";

type IconComponent = ComponentType<{ className?: string }>;

/** All exports here were verified against the installed icon packages. */
const brandIcons: Record<SkillIconKey, IconComponent> = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  shadcn: SiShadcnui,
  node: SiNodedotjs,
  express: SiExpress,
  betterauth: ShieldCheck,
  jwt: SiJsonwebtokens,
  zod: SiZod,
  mongodb: SiMongodb,
  stripe: SiStripe,
  cloudinary: SiCloudinary,
  gemini: SiGooglegemini,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
};

export function BrandIcon({
  name,
  className,
}: {
  name: SkillIconKey;
  className?: string;
}) {
  const Icon = brandIcons[name];
  return <Icon className={className} aria-hidden="true" />;
}
