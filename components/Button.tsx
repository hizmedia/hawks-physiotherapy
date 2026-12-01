import type { AnchorHTMLAttributes, ReactNode } from "react";

// Hawkes Physiotherapy's buttons, as on hawkesphysiotherapy.co.uk: pill shaped,
// bold capitals, and a plain colour change on hover. No magnetic pull, shine or
// ripple: quick and direct, like the clinic.
type Variant = "gold" | "primary" | "outline" | "outlineLight";
type Size = "md" | "sm";

const VARIANT_CLASSES: Record<Variant, string> = {
  gold: "bg-gold text-on-dark hover:bg-[#a8355a]",
  primary: "bg-primary text-on-dark hover:bg-[#1b2040]",
  outline: "border-2 border-primary/30 text-foreground hover:border-gold hover:text-accent",
  outlineLight: "border-2 border-on-dark/50 text-on-dark hover:border-energy hover:text-energy",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-7 py-3.5 text-[13px]",
  sm: "px-4 py-2 text-[11px]",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}) {
  return (
    <a
      {...props}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full font-sans font-bold uppercase tracking-[0.08em] transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
