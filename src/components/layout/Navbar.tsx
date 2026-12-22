"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/loan-application", label: "Apply for a Loan" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled
          ? "border-b border-line bg-paper/85 shadow-[0_8px_24px_-20px_rgb(42_24_56/0.5)] backdrop-blur-md"
          : "border-b border-transparent bg-paper"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Signal Crest Media — home" className="rounded-md">
          <Logo className="[&_.font-serif]:text-[1.15rem] sm:[&_.font-serif]:text-[1.4rem]" />
        </Link>

        <ul className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            const isApply = link.href === "/loan-application";
            if (isApply) {
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 sm:px-4 ${
                      active ? "bg-plum-800 text-white" : "bg-plum-900 text-white hover:bg-plum-800"
                    }`}
                  >
                    <FileText aria-hidden="true" className="hidden size-4 text-marigold sm:block" strokeWidth={2.2} />
                    <span className="sm:hidden">Apply</span>
                    <span className="hidden sm:inline">Apply for a Loan</span>
                  </Link>
                </li>
              );
            }
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                    active ? "text-plum-900" : "text-muted hover:text-plum-900"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-marigold" />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
