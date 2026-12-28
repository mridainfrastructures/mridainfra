"use client";
import { VariableFontHover } from "@/components/ui/variable-font-hover";

const navLinks = ["Overview", "About Us", "Portfolio", "Services", "Contact"];

export default function VariableFontHoverNav() {
  return (
    <nav className="flex flex-wrap items-center justify-center gap-8 px-6">
      {navLinks.map((link) => (
        <VariableFontHover
          className="cursor-pointer text-base text-white/75 transition-colors hover:text-white"
          fromFontVariationSettings="'wght' 400"
          key={link}
          label={link}
          staggerDuration={0.03}
          staggerFrom="center"
          toFontVariationSettings="'wght' 700"
        />
      ))}
    </nav>
  );
}
