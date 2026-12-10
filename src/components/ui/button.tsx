import Link from "next/link";
import type { ReactNode } from "react";
import { strategyHref, site } from "@/const/site";

export function ButtonLink({ href, children, variant = "primary", className = "", strategy = false }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  strategy?: boolean;
}) {
  const styles = `button button--${variant} ${className}`;
  return href.startsWith("/") ? <Link className={styles} href={href} data-strategy={strategy ? "" : undefined}>{children}</Link>
    : <a className={styles} href={href} data-strategy={strategy ? "" : undefined}>{children}</a>;
}

export function StrategyButton({ label = site.strategyLabel, variant = "primary" }: {
  label?: string;
  variant?: "primary" | "light";
}) {
  return <ButtonLink href={strategyHref} variant={variant} strategy>{label}</ButtonLink>;
}
