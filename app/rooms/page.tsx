'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { getPublicRooms, joinRoom, leaveRoom, createGroupChat } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Plus, 
  Users, 
  Globe, 
  ChevronRight, 
  X, 
  MessageCircle,
  Sparkles,
  Shield,
  Zap,
  Lock,
  UserPlus,
  LogOut
} from 'lucide-react';

interface Room {
  _id: string;
  name: string;
  description?: string;
  participants: unknown[];
  isPublic: boolean;
  participantCount: number;
  onlineCount: number;
  isJoined: boolean;
  createdAt: string;
  lastMessage?: {
    content: string;
    createdAt: string;
    sender: { username: string };
  };
}

export default function RoomsPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomDesc, setNewRoomDesc] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
  }, [user, router]);

  useEffect(() => {
    if (!user) return;
    const handler = setTimeout(() => {
      loadRooms(search);
    }, 300);
    return () => clearTimeout(handler);
  }, [search, user]);

  const loadRooms = async (searchQuery = '') => {
    try {
      const response = await getPublicRooms(1, searchQuery);
      setRooms(response.data.rooms);
    } catch (error) {
      console.error('Failed to load rooms:', error);
    }
  };

  const handleJoinRoom = async (roomId: string) => {
    try {
      await joinRoom(roomId);
      await loadRooms();
    } catch (error) {
      console.error('Failed to join room:', error);
    }
  };

  const handleLeaveRoom = async (roomId: string) => {
    try {
      await leaveRoom(roomId);
      await loadRooms();
    } catch (error) {
      console.error('Failed to leave room:', error);
    }
  };

  const handleCreateRoom = async () => {
    if (!newRoomName.trim()) return;
    
    setLoading(true);
    try {
      await createGroupChat({
        name: newRoomName,
        participants: [],
        description: newRoomDesc,
        isPublic: isPublic,
      });
      setShowCreateModal(false);
      setNewRoomName('');
      setNewRoomDesc('');
      await loadRooms();
    } catch (error: any) {
      console.error('Failed to create room:', error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'All Rooms', icon: Globe },
    { id: 'joined', name: 'My Rooms', icon: Users },
    { id: 'popular', name: 'Popular', icon: Zap },
  ];

  const filteredRooms = rooms.filter(room => {
    if (activeCategory === 'joined') return room.isJoined;
    if (activeCategory === 'popular') return (room.onlineCount > 5 || room.participantCount > 20);
    return true;
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#050506]">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-xs font-medium text-neutral-400">Version 2.1</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              <span className="text-white">A focused space for</span>
              <br />
              <span className="text-cyan-400">
                professional flow.
              </span>
            </h1>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg pt-2">
              Threads, groups, and updates in one calm interface—built for clarity, not noise.
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-[#050506] rounded-lg font-semibold hover:bg-neutral-200 transition-all">
                Open app
                <ChevronRight className="h-4 w-4" />
              </button>
              <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/[0.03] border border-white/[0.1] rounded-lg font-medium text-neutral-300 hover:text-white hover:bg-white/[0.05] transition-all">
                Watch demo
              </button>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              {[
                { icon: Shield, label: 'Secure' },
                { icon: MessageCircle, label: 'Voice' },
                { icon: Globe, label: 'Sync' },
                { icon: Lock, label: 'Private' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <item.icon className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Create Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-white">Discover Rooms</h2>
            <p className="text-neutral-500 text-sm mt-1">Join communities that match your interests</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500 rounded-lg text-[#050506] font-semibold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
          >
            <Plus className="h-4 w-4" />
            Create Room
          </button>
        </div>
        
        {/* Categories & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/[0.08]">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? 'bg-cyan-500 text-[#050506] shadow-lg'
                      : 'text-neutral-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{cat.name}</span>
                </button>
              );
            })}
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search rooms..."
              className="w-full sm:w-64 pl-9 pr-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>
        
        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="h-10 w-10 text-neutral-600" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No rooms found</h3>
            <p className="text-neutral-500">Be the first to create a room and start the conversation</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-cyan-500 rounded-lg text-[#050506] font-semibold hover:bg-cyan-400 transition-all"
            >
              <Plus className="h-4 w-4" />
              Create Room
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-[#0a0a0c] border border-white/[0.08] rounded-2xl hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Room Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-cyan-500/15 ring-1 ring-cyan-500/20 flex items-center justify-center">
                          <MessageCircle className="h-5 w-5 text-cyan-400" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-white">{room.name}</h3>
                            {room.isPublic ? (
                              <Globe className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 text-yellow-500" />
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1.5">
                              <Users className="h-3 w-3 text-neutral-500" />
                              <span className="text-xs text-neutral-500">{room.participantCount} members</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                              <span className="text-xs text-neutral-500">{room.onlineCount} online</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Last Message Preview */}
                      {room.lastMessage && (
                        <div className="ml-15 mb-3">
                          <p className="text-sm text-neutral-400 line-clamp-1">
                            <span className="text-cyan-400/90">{room.lastMessage.sender.username}:</span>{' '}
                            {room.lastMessage.content}
                          </p>
                          <p className="text-xs text-neutral-600 mt-1">
                            {new Date(room.lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* Join/Leave Button */}
                    <div className="ml-4">
                      {room.isJoined ? (
                        <button
                          onClick={() => handleLeaveRoom(room._id)}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-neutral-300 text-sm font-medium hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all"
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          Leave
                        </button>
                      ) : (
                        <button
                          onClick={() => handleJoinRoom(room._id)}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 text-[#050506] text-sm font-semibold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                        >
                          <UserPlus className="h-3.5 w-3.5" />
                          Join
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Active Participants Preview */}
                  {room.onlineCount > 0 && (
                    <div className="flex items-center gap-1 mt-3 pt-3 border-t border-white/[0.06]">
                      <div className="flex -space-x-1">
                        {Array.from({ length: Math.min(3, room.onlineCount) }).map((_, i) => (
                          <div
                            key={i}
                            className="w-6 h-6 rounded-full bg-[#050506] border border-[#0a0a0c] flex items-center justify-center"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                          </div>
                        ))}
                      </div>
                      <span className="text-xs text-neutral-500 ml-2">
                        {room.onlineCount} active now
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      
      {/* Create Room Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0a0a0c] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/[0.08]">
                <h3 className="text-xl font-semibold text-white">Create New Room</h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 rounded-lg text-neutral-500 hover:text-white hover:bg-white/5 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="p-5 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Room Name</label>
                  <input
                    type="text"
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    placeholder="e.g., Product Design"
                    className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-500/50"
                    autoFocus
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Description (optional)</label>
                  <textarea
                    value={newRoomDesc}
                    onChange={(e) => setNewRoomDesc(e.target.value)}
                    placeholder="What's this room about?"
                    rows={3}
                    className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-500/50 resize-none"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">Visibility</p>
                    <p className="text-xs text-neutral-500">Public rooms are discoverable by everyone</p>
                  </div>
                  <button
                    onClick={() => setIsPublic(!isPublic)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      isPublic ? 'bg-cyan-500' : 'bg-white/10'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        isPublic ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
              
              <div className="flex gap-3 p-5 border-t border-white/[0.08]">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-neutral-300 font-medium hover:bg-white/[0.08] transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateRoom}
                  disabled={!newRoomName.trim() || loading}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-cyan-500 text-[#050506] font-semibold hover:bg-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Creating...' : 'Create Room'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}