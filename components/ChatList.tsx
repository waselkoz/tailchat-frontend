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
    <div className="flex w-80 flex-col border-r border-white/[0.04] bg-[#050506]">
      <div className="p-5 z-10">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            placeholder="Search chats..."
            className="w-full rounded-2xl border border-white/[0.06] bg-white/[0.02] py-2.5 pl-10 pr-4 text-[14px] text-white placeholder:text-neutral-500 focus:border-cyan-500/30 focus:bg-white/[0.04] focus:outline-none transition-all shadow-inner"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto px-3 pb-4 flex flex-col gap-1">
        {(!chats || chats.length === 0) && (
          <div className="p-5 mt-2 mx-2 text-center text-[13px] text-neutral-500 border border-dashed border-white/[0.08] rounded-2xl bg-white/[0.01]">
            You haven't joined any chats yet. <br/><span className="mt-1 block text-cyan-500/80">Go to Rooms and click Join!</span>
          </div>
        )}
        
        {chats && chats.length > 0 && chats.map((chat) => {
          const isActive = activeChat?._id === chat._id;
          return (
            <button
              key={chat._id}
              onClick={() => onSelectChat(chat)}
              className={`flex w-full items-center gap-3 p-3 text-left transition-all duration-200 rounded-2xl group ${
                isActive 
                  ? 'bg-cyan-500/10 shadow-sm shadow-cyan-500/5' 
                  : 'hover:bg-white/[0.04]'
              }`}
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[15px] font-bold transition-colors ${
                isActive ? 'bg-cyan-600/20 text-cyan-400' : 'bg-[#111114] text-neutral-300 border border-white/[0.06] group-hover:border-white/[0.1] group-hover:bg-white/[0.06]'
              }`}>
                {getInitial(chat)}
              </div>
              
              <div className="min-w-0 flex-1 text-left flex flex-col justify-center">
                <div className="flex items-center justify-between gap-2">
                  <p className={`font-medium truncate text-[14px] ${isActive ? 'text-white' : 'text-neutral-200 group-hover:text-white transition-colors'}`}>
                    {getChatName(chat)}
                  </p>
                  <span className="text-[10px] text-neutral-500 shrink-0 font-medium">12:30</span>
                </div>
                
                <div className="flex items-center justify-between gap-3 mt-0.5">
                  <p className={`truncate text-[13px] leading-tight ${isActive ? 'text-cyan-100/70' : 'text-neutral-500'}`}>
                    {chat.lastMessage?.content || 'Started a conversation'}
                  </p>
                  
                  {chat.unreadCount && chat.unreadCount > 0 && (
                    <div className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-cyan-500 px-1 shrink-0">
                      <span className="text-[10px] font-bold text-[#050506] leading-none">{chat.unreadCount}</span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}