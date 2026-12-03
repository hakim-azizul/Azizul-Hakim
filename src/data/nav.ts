/** Primary navigation targets. Section ids must match these hashes. */
export interface NavLink {
  href: `#${string}`;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];
