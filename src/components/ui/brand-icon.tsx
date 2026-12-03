import type { ComponentType } from "react";
import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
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
  express: SiExpress,
  betterauth: ShieldCheck,
  mongodb: SiMongodb,
  vercel: SiVercel,
  node: SiNodedotjs,
  git: ShieldCheck,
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
