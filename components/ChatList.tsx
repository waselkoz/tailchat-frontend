'use client';

import { Search } from 'lucide-react';
import { Chat } from '@/types';

interface ChatListProps {
  chats: Chat[];
  activeChat: Chat | null;
  onSelectChat: (chat: Chat) => void;
}

export default function ChatList({ chats, activeChat, onSelectChat }: ChatListProps) {
  const getChatName = (chat: Chat): string => {
    if (chat.isGroup) return chat.name || 'Group';
    const otherUser = chat.participants[0];
    return otherUser?.username || 'Unknown';
  };

  const getInitial = (chat: Chat): string => {
    const name = getChatName(chat);
    return name[0]?.toUpperCase() || '?';
  };

  return (
    <div className="flex w-80 flex-col border-r border-white/[0.08] bg-[#0a0a0c]">
      <div className="border-b border-white/[0.08] p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            placeholder="Search chats..."
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] py-2 pl-9 pr-4 text-white placeholder:text-neutral-600 focus:border-cyan-500/40 focus:outline-none"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <button
            key={chat._id}
            onClick={() => onSelectChat(chat)}
            className={`flex w-full items-center gap-3 p-4 text-left transition hover:bg-white/[0.04] ${
              activeChat?._id === chat._id ? 'border-l-2 border-cyan-500 bg-white/[0.04]' : 'border-l-2 border-transparent'
            }`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold text-cyan-300 ring-1 ring-white/[0.06]">
              {getInitial(chat)}
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="font-medium text-white">{getChatName(chat)}</p>
              <p className="truncate text-sm text-neutral-500">
                {chat.lastMessage?.content || 'No messages yet'}
              </p>
            </div>
            {chat.unreadCount && chat.unreadCount > 0 && (
              <div className="flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-600 px-1">
                <span className="text-[11px] font-medium text-[#050506]">{chat.unreadCount}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}