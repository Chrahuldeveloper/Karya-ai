"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ListChecks,
  FilePlus2,
  FileText,
  FolderKanban,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { createClient } from "@/supabase/client";

const NAV_ITEMS = [
  { label: "Home", href: "/employee/dashboard", icon: Home },
  { label: "My Work", href: "/employee/work", icon: ListChecks },
  { label: "Submit Report", href: "/employee/submit-report", icon: FilePlus2 },
  { label: "My Reports", href: "/employee/reports", icon: FileText },
  { label: "My Projects", href: "/employee/projects", icon: FolderKanban },
  { label: "My Profile", href: "/employee/profile", icon: User },
];

type SidebarProps = {
  onLogout?: () => void;
};

export default function Sidebar({ onLogout }: SidebarProps) {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userName, setUserName] = useState("Loading...");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = localStorage.getItem("user_id");

        if (!userId) {
          setUserName("Employee");
          setUserRole("");
          return;
        }

        const supabase = createClient();

        const { data, error } = await supabase
          .from("users")
          .select("full_name, role")
          .eq("user_id", userId)
          .single();

        if (error) {
          console.error("Error fetching employee:", error);
          setUserName("Employee");
          return;
        }

        setUserName(data.full_name || "Employee");
        setUserRole(data.role || "Employee");

      } catch (error) {
        console.error("Error:", error);
        setUserName("Employee");
      }
    };

    fetchUser();
  }, []);

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes the drawer and the page can't scroll behind it.
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation"
        aria-expanded={mobileOpen}
        aria-controls="employee-sidebar"
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#08080b]/90 text-white shadow-lg shadow-black/40 backdrop-blur transition duration-200 hover:border-purple-500/40 hover:bg-purple-500/10 active:scale-95 md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ease-in-out motion-reduce:transition-none md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="employee-sidebar"
        aria-label="Employee navigation"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 max-w-[85vw] shrink-0 flex-col border-r border-white/10 bg-[#08080b] shadow-2xl shadow-purple-950/30 transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:sticky md:top-0 md:z-auto md:h-screen md:w-64 md:max-w-none md:translate-x-0 md:shadow-none ${
          mobileOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full md:visible"
        }`}
      >
        {/* Glow */}
        <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-purple-600/15 blur-3xl" />

        {/* Brand */}
        <div className="relative flex items-center gap-3 px-6 py-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-purple-500/30">
            क
          </div>

          <span className="text-lg font-bold tracking-tight text-white">
            Karya AI
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="relative flex-1 space-y-1 overflow-y-auto px-4 pb-4">
          <p className="mb-3 px-3 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">
            Employee portal
          </p>

          {NAV_ITEMS.map(({ label, href, icon: Icon }, index) => {
            const active = pathname.startsWith(href);
            const delay = mobileOpen ? 80 + index * 40 : 0;

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                style={{
                  transition: `opacity 300ms ${delay}ms, transform 300ms ${delay}ms, background-color 200ms, color 200ms`,
                }}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 motion-reduce:transition-none ${
                  mobileOpen
                    ? "max-md:translate-x-0 max-md:opacity-100"
                    : "max-md:-translate-x-3 max-md:opacity-0"
                } ${
                  active
                    ? "bg-linear-to-r from-purple-600/25 to-fuchsia-500/10 text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {/* Active indicator */}
                <span
                  className={`absolute -left-4 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-linear-to-b from-purple-400 to-fuchsia-400 transition-transform duration-300 motion-reduce:transition-none ${
                    active ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <Icon
                  className={`h-4.5 w-4.5 shrink-0 transition duration-300 group-hover:scale-110 motion-reduce:transition-none ${
                    active
                      ? "text-purple-300"
                      : "text-gray-500 group-hover:text-purple-300"
                  }`}
                />

                <span className="flex-1 truncate">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="relative flex items-center gap-3 border-t border-white/10 px-5 py-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-purple-500 to-fuchsia-500 text-sm font-semibold text-white shadow-lg shadow-purple-500/20">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {userName}
            </p>
            <p className="truncate text-xs text-gray-400">
              {userRole}
            </p>
          </div>

          <button
            onClick={onLogout}
            aria-label="Log out"
            className="rounded-md p-2 text-gray-400 transition-colors hover:bg-red-500/10 hover:text-red-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </>
  );
}