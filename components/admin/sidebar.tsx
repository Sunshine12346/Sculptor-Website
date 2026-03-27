"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Palette,
  Calendar,
  Mail,
  User,
  FileText,
  Settings,
} from "lucide-react";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
    color: "text-sky-500",
  },
  {
    label: "Artworks",
    icon: Palette,
    href: "/admin/artworks",
    color: "text-violet-500",
  },
  {
    label: "Exhibitions",
    icon: Calendar,
    href: "/admin/exhibitions",
    color: "text-pink-700",
  },
  {
    label: "Inbox",
    icon: Mail,
    href: "/admin/messages",
    color: "text-orange-700",
  },
  {
    label: "Biography",
    icon: User,
    href: "/admin/biography",
    color: "text-emerald-500",
  },
  {
    label: "Press",
    icon: FileText,
    href: "/admin/press",
    color: "text-yellow-600",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/admin/settings",
    color: "text-gray-500",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4 py-4 flex flex-col h-full bg-[#111827] text-white">
      <div className="px-3 py-2 flex-1">
        <Link href="/admin" className="flex items-center pl-3 mb-14">
          <h1 className="text-2xl font-bold">Studio CMS</h1>
        </Link>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                pathname === route.href
                  ? "text-white bg-white/10"
                  : "text-zinc-400",
              )}
            >
              <div className="flex items-center flex-1">
                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                {route.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
