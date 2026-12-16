import type { ReactNode } from "react";
import { Squiggle } from "./Shapes";

/** Big page title with a hand-drawn underline, and an optional decoration on the right. */
export default function PageHeader({
  title,
  subtitle,
  color = "var(--color-tomato)",
  decoration,
}: {
  title: string;
  subtitle?: ReactNode;
  color?: string;
  decoration?: ReactNode;
}) {
  return (
    <header className="relative mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16">
      <h1 className="inline-block text-5xl font-extrabold sm:text-6xl">
        {title}
        <Squiggle className="mt-1 block h-4 w-full" stroke={color} waves={8} strokeWidth={5} />
      </h1>
      {subtitle && <p className="mt-4 max-w-2xl text-lg text-ink-soft">{subtitle}</p>}
      {decoration && (
        <div className="pointer-events-none absolute right-6 top-10 hidden sm:block" aria-hidden="true">
          {decoration}
        </div>
      )}
    </header>
  );
}
