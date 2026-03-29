'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MessageCircle, Heart, Share2, MoreHorizontal, Image as ImageIcon } from 'lucide-react';
import { getFeed, createTail, reactToTail } from '@/lib/api';

export default function FeedPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedLoading, setFeedLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    loadFeed();
  }, [user, router]);

  const loadFeed = async () => {
    try {
      const response = await getFeed();
      setPosts(response.data.tails || []);
    } catch (error) {
      console.error('Failed to load feed:', error);
    } finally {
      setFeedLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!newPost.trim() || loading) return;
    setLoading(true);
    try {
      await createTail({ content: newPost });
      setNewPost('');
      await loadFeed();
    } catch (error) {
      console.error('Failed to create tail:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReact = async (tailId: string) => {
    if (!user) return;
    try {
      await reactToTail(tailId, '❤️');
      setPosts(currentPosts => currentPosts.map(post => {
        if (post._id === tailId) {
          const hasReacted = post.reactions?.some((r: any) => r.user?._id === user._id || r.user === user._id);
          if (hasReacted) {
             return { ...post, reactions: post.reactions.filter((r: any) => r.user?._id !== user._id && r.user !== user._id) };
          } else {
             return { ...post, reactions: [...(post.reactions || []), { emoji: '❤️', user: { _id: user._id } }] };
          }
        }
        return post;
      }));
    } catch (error) {
      console.error('Failed to react:', error);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#050506] pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">Global Feed</h1>
          <p className="mt-1 text-sm text-neutral-500">Catch up on what&apos;s happening across your network.</p>
        </div>

        {/* Create Post */}
        <div className="mb-8 rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-5 shadow-lg">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20">
              {user.username?.[0]?.toUpperCase()}
            </div>
            <div className="relative flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share an update with your network..."
                rows={1}
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                style={{ minHeight: '80px' }}
              />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <div className="flex gap-2">
              <button className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-neutral-500 transition-colors hover:bg-white/[0.04] hover:text-cyan-400">
                <ImageIcon className="h-4 w-4" />
                Media
              </button>
            </div>
            <button
              onClick={handleCreatePost}
              disabled={!newPost.trim() || loading}
              className="rounded-lg bg-cyan-500 px-6 py-2 text-sm font-semibold text-[#050506] transition hover:bg-cyan-400 disabled:opacity-50"
            >
              {loading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </div>

        {/* Feed Timeline */}
        <div className="space-y-6">
          {feedLoading ? (
            <div className="flex justify-center py-10">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-cyan-500 animate-pulse"></div>
                <div className="h-3 w-3 rounded-full bg-cyan-500 animate-pulse delay-75"></div>
                <div className="h-3 w-3 rounded-full bg-cyan-500 animate-pulse delay-150"></div>
              </div>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12 border border-white/[0.08] bg-[#0a0a0c] rounded-2xl">
              <MessageCircle className="mx-auto h-12 w-12 text-neutral-600 mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No updates yet</h3>
              <p className="text-sm text-neutral-500">Be the first to share an update with your network.</p>
            </div>
          ) : (
            posts.map((post, index) => {
              const hasReacted = post.reactions?.some((r: any) => user && (r.user?._id === user._id || r.user === user._id));
              return (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-5 shadow-lg group hover:border-cyan-500/20 transition-all"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-sm font-semibold text-white ring-1 ring-white/10"
                           style={{
                             backgroundImage: post.sender?.avatar ? `url(${post.sender.avatar})` : 'none',
                             backgroundSize: 'cover',
                           }}>
                        {!post.sender?.avatar && (post.sender?.username?.[0]?.toUpperCase() || 'U')}
                      </div>
                      <div className="cursor-pointer" onClick={() => router.push(`/profile/${post.sender?._id}`)}>
                        <h3 className="font-semibold text-white hover:text-cyan-400 transition">{post.sender?.username || 'Unknown'}</h3>
                        <p className="text-xs text-neutral-500">
                          {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <button className="rounded-full p-2 text-neutral-500 transition hover:bg-white/5 hover:text-white">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <p className="mb-4 text-[15px] leading-relaxed text-neutral-300 whitespace-pre-wrap">
                    {post.content}
                  </p>
                  
                  <div className="flex items-center gap-6 border-t border-white/[0.06] pt-4">
                    <button 
                      onClick={() => handleReact(post._id)}
                      className={`flex items-center gap-2 text-sm transition hover:text-cyan-400 ${hasReacted ? 'text-cyan-500' : 'text-neutral-500'}`}
                    >
                      <Heart className="h-4 w-4" fill={hasReacted ? "currentColor" : "none"} />
                      {post.reactions?.length || 0}
                    </button>
                    <button className="flex items-center gap-2 text-sm text-neutral-500 transition hover:text-cyan-400">
                      <MessageCircle className="h-4 w-4" />
                      {post.comments?.length || 0}
                    </button>
                    <button className="flex items-center gap-2 text-sm text-neutral-500 transition hover:text-cyan-400">
                      <Share2 className="h-4 w-4" />
                      Share
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
