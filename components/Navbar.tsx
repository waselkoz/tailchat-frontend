'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Users, Home, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
  { href: '/rooms', label: 'Rooms', icon: Users },
  { href: '/feed', label: 'Feed', icon: MessageCircle },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0a0a0c]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-cyan-400" strokeWidth={2} />
            <span className="font-semibold tracking-tight text-white">Tailchat</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'bg-white/[0.06] text-cyan-300'
                      : 'text-neutral-500 hover:bg-white/[0.04] hover:text-neutral-200'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 opacity-80" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}

            {user ? (
              <div className="ml-2 flex items-center gap-2 border-l border-white/[0.08] pl-3">
                <Link
                  href={`/profile/${user._id}`}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-white/[0.04]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 ring-1 ring-white/10">
                    <span className="text-sm font-medium text-cyan-300">
                      {user.username[0].toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden text-sm text-neutral-300 md:inline">{user.username}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-md p-2 text-neutral-500 transition-colors hover:bg-white/[0.04] hover:text-white"
                  aria-label="Log out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="ml-2 rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-[#050506] transition-colors hover:bg-cyan-400"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
