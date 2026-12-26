"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();
  const isWork = pathname.startsWith("/work");
  if (["/", "/about", "/work", "/experiments"].includes(pathname)) return null;

  return (
    <header className="flex min-h-16 items-center justify-between gap-4 border-b border-[#dedede] px-4 sm:px-8">
      <Link href="/" className="text-base font-medium">Siddharth</Link>
      <nav aria-label="Main" className="flex items-center gap-3 text-sm sm:gap-6">
        <Link href="/work" aria-current={isWork ? "page" : undefined} className="aria-[current=page]:underline underline-offset-4">
          Work
        </Link>
        <Link href="/playground" aria-current={pathname === "/playground" ? "page" : undefined} className="aria-[current=page]:underline underline-offset-4">
          Playground
        </Link>
        <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} className="rounded-sm bg-[#2240d6] px-4 py-1.5 text-white">
          Info
        </Link>
      </nav>
    </header>
  );
}
