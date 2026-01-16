"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  user?: {
    name: string;
    credits: number;
    streak: number;
  };
}

export default function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/writing") {
      return pathname?.startsWith("/writing");
    }
    return pathname === path;
  };

  return (
    <nav className="bg-white border-b border-slate-200 py-3 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-xl">✍️</span>
            </div>
            <span className="text-2xl font-bold text-slate-900">
              WriteWise
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink href="/writing" active={isActive("/writing")}>
              <span className="mr-1">📝</span> Writing
            </NavLink>
            <NavLink href="/vocabulary" active={isActive("/vocabulary")}>
              <span className="mr-1">📚</span> Vocabulary
            </NavLink>
            <NavLink href="/leaderboard" active={isActive("/leaderboard")}>
              <span className="mr-1">🏆</span> Leaderboard
            </NavLink>
          </div>

          {/* User Section */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {/* Streak */}
                <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
                  <span className="text-lg">🔥</span>
                  <span className="text-orange-600 font-semibold text-sm">{user.streak}</span>
                </div>

                {/* Credits */}
                <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-full">
                  <span className="text-lg">💎</span>
                  <span className="text-indigo-600 font-semibold text-sm">{user.credits}</span>
                </div>

                {/* Profile */}
                <Link
                  href="/profile"
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition-colors"
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-sm font-bold text-white">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-700 hidden lg:block">{user.name}</span>
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg hover:from-yellow-400 hover:to-orange-400 transition-all shadow-lg"
                >
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${
        active
          ? "bg-yellow-500/20 text-yellow-400"
          : "text-gray-300 hover:text-white hover:bg-gray-700/50"
      }`}
    >
      {children}
    </Link>
  );
}
