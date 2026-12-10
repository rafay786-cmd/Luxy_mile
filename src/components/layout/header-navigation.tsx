"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navigation, phoneHref, site } from "@/const/site";
import { StrategyButton } from "@/components/ui/button";

function isCurrent(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function HeaderNavigation({ serviceLinks }: { serviceLinks: { href: string; title: string }[] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dropdown = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    dialog.current?.close();
    if (dropdown.current) dropdown.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1080px)");
    function closeMobile() {
      if (media.matches) dialog.current?.close();
    }
    media.addEventListener("change", closeMobile);
    return () => media.removeEventListener("change", closeMobile);
  }, []);

  function closeDropdown() {
    if (dropdown.current) dropdown.current.open = false;
  }

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(({ href, label }) => href === "/services" ? (
          <details className="nav-dropdown" ref={dropdown} key={href}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeDropdown(); }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                closeDropdown();
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}>
            <summary className={isCurrent(pathname, href) ? "nav-active" : undefined}>{label}<ChevronDown size={14} aria-hidden /></summary>
            <div className="nav-popover" data-motion-panel>
              <Link href={href} onClick={closeDropdown}>All Services</Link>
              {serviceLinks.map((service) => <Link href={service.href} key={service.href} onClick={closeDropdown}>{service.title}</Link>)}
            </div>
          </details>
        ) : (
          <Link href={href} key={href} aria-current={pathname === href ? "page" : undefined} className={isCurrent(pathname, href) ? "nav-active" : undefined}>{label}</Link>
        ))}
      </nav>
      <button ref={trigger} type="button" className="icon-button mobile-trigger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu aria-hidden size={23} /></button>
      <dialog className="mobile-menu" ref={dialog} aria-labelledby="mobile-title" onClose={() => trigger.current?.focus()}>
        <div className="mobile-menu-inner" data-motion-panel>
          <div className="mobile-menu-top"><h2 id="mobile-title">Menu</h2><button type="button" className="icon-button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X size={24} aria-hidden /></button></div>
          <nav aria-label="Mobile navigation">
            {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => dialog.current?.close()}>{label}</Link>)}
          </nav>
          {phoneHref && <a href={phoneHref}>{site.phone}</a>}
          <div onClick={(event) => { if ((event.target as Element).closest("a")) dialog.current?.close(); }}><StrategyButton /></div>
        </div>
      </dialog>
    </>
  );
}
