'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Mail, Shield, CheckCircle2, Lock, Edit3, MessageCircle, Globe, Users } from 'lucide-react';
import { getUserById, getUserProfileRooms } from '@/lib/api';

interface Room {
  _id: string;
  name: string;
  isPublic: boolean;
  participantCount: number;
}

export default function ProfilePage({ params }: { params: { id: string } }) {
  const { user: currentUser } = useAuthStore();
  const router = useRouter();

  const [profileUser, setProfileUser] = useState<any>(null);
  const [profileRooms, setProfileRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
      return;
    }

    const fetchProfileData = async () => {
      try {
        setLoading(true);
        const [userRes, roomsRes] = await Promise.all([
          getUserById(params.id),
          getUserProfileRooms(params.id)
        ]);
        setProfileUser(userRes.data.user);
        setProfileRooms(roomsRes.data.rooms);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [params.id, currentUser, router]);

  if (!currentUser) return null;
  if (loading) return (
    <div className="min-h-screen bg-[#050506] flex items-center justify-center">
      <div className="flex items-center gap-3 text-cyan-500">
        <div className="h-4 w-4 rounded-full bg-cyan-500 animate-pulse" />
        <div className="h-4 w-4 rounded-full bg-cyan-500 animate-pulse delay-75" />
        <div className="h-4 w-4 rounded-full bg-cyan-500 animate-pulse delay-150" />
      </div>
    </div>
  );
  if (!profileUser) return <div className="min-h-screen bg-[#050506] flex items-center justify-center text-red-400">Profile not found</div>;

  const isOwnProfile = currentUser._id === profileUser._id;

  return (
    <div className="min-h-screen bg-[#050506] pb-20">
      <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
        {/* Cover Photo & Avatar Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-20 rounded-3xl border border-white/[0.08] bg-[#0a0a0c] overflow-hidden"
        >
          <div className="h-48 w-full bg-gradient-to-br from-cyan-900/40 via-[#0a0a0c] to-[#0a0a0c]" />
          <div className="absolute -bottom-12 left-8 flex items-end gap-6">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[#0a0a0c] bg-neutral-800 text-3xl font-bold text-cyan-400">
                {profileUser.username?.[0]?.toUpperCase()}
              </div>
              {isOwnProfile && (
                <button className="absolute -bottom-2 -right-2 rounded-full border border-white/10 bg-[#0a0a0c] p-2 text-neutral-400 hover:text-white transition-colors">
                  <Edit3 className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="pb-2">
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                {profileUser.username}
                <CheckCircle2 className="h-5 w-5 text-cyan-400" />
              </h1>
              <p className="text-sm text-neutral-500 font-medium">
                {isOwnProfile ? 'Professional Member (You)' : 'Professional Member'}
              </p>
            </div>
          </div>
          
          <div className="absolute right-8 bottom-6 flex gap-3">
            {isOwnProfile ? (
              <button className="rounded-lg bg-white/[0.03] border border-white/[0.08] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.06]">
                Edit Profile
              </button>
            ) : (
              <button className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-[#050506] transition hover:bg-cyan-400 shadow-lg shadow-cyan-500/20">
                Message Options
              </button>
            )}
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Main Info Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
              <h2 className="mb-6 text-xl font-semibold text-white">About</h2>
              <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                <p className="text-sm leading-relaxed text-neutral-400">
                  {profileUser.bio || "This user hasn't added a bio yet. They prefer to let their code and communication speak for themselves."}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
              <h2 className="mb-6 text-xl font-semibold text-white">
                {isOwnProfile ? 'Your Rooms' : 'Public Rooms'}
              </h2>
              {profileRooms.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 rounded-full bg-white/[0.03] p-4 text-neutral-600 border border-white/[0.06]">
                    <Lock className="h-8 w-8" />
                  </div>
                  <h3 className="text-sm font-medium text-white">No rooms to show</h3>
                  <p className="mt-1 text-xs text-neutral-500">
                    {isOwnProfile ? "You haven't joined any rooms yet." : "This user isn't in any public rooms."}
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {profileRooms.map((room) => (
                    <div key={room._id} className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-cyan-500/30 transition-all cursor-pointer">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20">
                        <MessageCircle className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-white truncate">{room.name}</h3>
                          {room.isPublic ? (
                            <Globe className="h-3 w-3 text-emerald-400 shrink-0" />
                          ) : (
                            <Lock className="h-3 w-3 text-yellow-500 shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Users className="h-3 w-3 text-neutral-500" />
                          <span className="text-xs text-neutral-500">{room.participantCount} members</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => router.push('/rooms')}
                        className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.08] transition"
                      >
                        View
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
              <h2 className="mb-4 text-base font-semibold text-white">Details</h2>
              <div className="space-y-4">
                {isOwnProfile && (
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Email Address</label>
                    <div className="mt-1 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-cyan-500/80" />
                      <span className="text-sm text-neutral-300">{profileUser.email}</span>
                    </div>
                  </div>
                )}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Account ID</label>
                  <div className="mt-1 flex items-center gap-2">
                    <User className="h-4 w-4 text-neutral-500" />
                    <span className="text-sm font-mono text-neutral-400 truncate" title={profileUser._id}>{profileUser._id}</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Security</label>
                  <div className="mt-1 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-emerald-500/80" />
                    <span className="text-sm text-emerald-400/90">Verified Account</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6">
              <h2 className="mb-4 text-base font-semibold text-white">Statistics</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/[0.04] bg-white/[0.02] p-4 text-center">
                  <span className="block text-2xl font-bold text-white">{profileRooms.length}</span>
                  <span className="text-xs font-medium text-neutral-500">Rooms</span>
                </div>
                <div className="rounded-xl border border-white/[0.04] bg-white/[0.02] p-4 text-center">
                  <span className="block text-2xl font-bold text-white">{profileUser.followers?.length || 0}</span>
                  <span className="text-xs font-medium text-neutral-500">Followers</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
