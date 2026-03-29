'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { Bell, Lock, Monitor, LogOut } from 'lucide-react';

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#050506] pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
          <p className="mt-1 text-sm text-neutral-500">Manage your account preferences and application layout.</p>
        </div>

        <div className="space-y-6">
          {/* Appearance */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-white/[0.06] pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <Monitor className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold text-white">Appearance</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Theme</p>
                  <p className="text-xs text-neutral-500">Select your preferred interface color scheme.</p>
                </div>
                <select className="rounded-lg border border-white/[0.08] bg-[#050506] px-3 py-1.5 text-sm text-neutral-300 focus:border-cyan-500/50 focus:outline-none">
                  <option>System Default</option>
                  <option>Dark Mode</option>
                  <option>Light Mode</option>
                </select>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-white/[0.06] pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <Bell className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold text-white">Notifications</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Push Notifications</p>
                  <p className="text-xs text-neutral-500">Receive alerts for important messages and mentions.</p>
                </div>
                <button className="relative h-6 w-11 rounded-full bg-cyan-500 transition-colors">
                  <span className="absolute right-1 top-1 h-4 w-4 translate-x-0 rounded-full bg-[#050506] transition-transform" />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Email Digests</p>
                  <p className="text-xs text-neutral-500">Daily summary of missed activity.</p>
                </div>
                <button className="relative h-6 w-11 rounded-full bg-white/10 transition-colors">
                  <span className="absolute left-1 top-1 h-4 w-4 translate-x-0 rounded-full bg-white transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* Privacy & Security */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-white/[0.06] pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <Lock className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold text-white">Privacy & Security</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Online Status</p>
                  <p className="text-xs text-neutral-500">Allow others to see when you are active.</p>
                </div>
                <button className="relative h-6 w-11 rounded-full bg-cyan-500 transition-colors">
                  <span className="absolute right-1 top-1 h-4 w-4 translate-x-0 rounded-full bg-[#050506] transition-transform" />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Read Receipts</p>
                  <p className="text-xs text-neutral-500">Show when you have read messages.</p>
                </div>
                <button className="relative h-6 w-11 rounded-full bg-cyan-500 transition-colors">
                  <span className="absolute right-1 top-1 h-4 w-4 translate-x-0 rounded-full bg-[#050506] transition-transform" />
                </button>
              </div>
              
              <div className="pt-2 border-t border-white/[0.06]">
                <button className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors">
                  Change Password
                </button>
              </div>
            </div>
          </section>
          
          {/* Account Actions */}
          <section className="bg-transparent pt-4 flex justify-between">
             <button
               onClick={logout} 
               className="flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.08] px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:border-red-500/20">
               <LogOut className="h-4 w-4" />
               Sign Out
             </button>
             <button className="flex items-center gap-2 rounded-lg border border-red-500/20 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-500/10">
               Delete Account
             </button>
          </section>
        </div>
      </div>
    </div>
  );
}
