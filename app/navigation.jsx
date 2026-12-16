"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const path = usePathname();
  return (
    <nav className="label-text pointer-events-none relative z-10 mx-auto bg-transparent flex w-full max-w-[346px] shrink-0 flex-wrap justify-center gap-x-10 gap-y-3 text-[#202020] sm:max-w-none">
      {["Home", "About", "Work", "Playground"].map(name => {
        const href = name === "Home" ? "/" : "/" + name.toLowerCase();
        return (
          <Link key={name} href={href} aria-current={path === href ? "page" : undefined}
            className="pointer-events-auto border-b border-transparent py-1 aria-[current=page]:border-black">
            {name}
          </Link>
        );
      })}
    </nav>
  );
}
