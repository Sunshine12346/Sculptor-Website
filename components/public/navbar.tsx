"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar({ artistName }: { artistName: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const routes = [
    { name: "Portfolio", href: "/portfolio" },
    { name: "Exhibitions", href: "/exhibitions" },
    { name: "About", href: "/about" },
    { name: "Press", href: "/press" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-serif font-bold tracking-tighter"
        >
          {artistName || "Sculptor Portfolio"}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm uppercase tracking-widest hover:opacity-100 transition-opacity",
                pathname === route.href
                  ? "opacity-100 font-bold"
                  : "opacity-50",
              )}
            >
              {route.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              onClick={() => setIsOpen(false)}
              className="text-lg uppercase tracking-widest"
            >
              {route.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
