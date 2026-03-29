'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Phone, Video, Info, MoreVertical, MessageCircle } from 'lucide-react';
import MessageForm from './MessageForm';
import { Chat, Message, SocketWithUser } from '@/types';

interface ChatWindowProps {
  chat: Chat | null;
  messages: Message[];
  onSendMessage: (content: string, type?: string, media?: File) => void;
  socket: SocketWithUser | null;
}

export default function ChatWindow({ chat, messages, onSendMessage, socket }: ChatWindowProps) {
  const [localMessages, setLocalMessages] = useState<Message[]>(messages);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  useEffect(() => {
    if (!socket) return;
    
    // Listen for new messages
    const handleNewMessage = (message: Message) => {
      if (message.chatId === chat?._id) {
        setLocalMessages(prev => [...prev, message]);
      }
    };
    
    // Listen for typing indicators
    const handleTypingStart = ({ userId, chatId }: { userId: string; chatId: string }) => {
      if (chatId === chat?._id && userId !== socket.userId) {
        setIsTyping(true);
        setTypingUser('Someone');
      }
    };
    
    const handleTypingStop = ({ chatId }: { userId: string; chatId: string }) => {
      if (chatId === chat?._id) {
        setIsTyping(false);
        setTypingUser(null);
      }
    };
    
    socket.on('message:receive', handleNewMessage);
    socket.on('typing:start', handleTypingStart);
    socket.on('typing:stop', handleTypingStop);
    
    return () => {
      socket.off('message:receive', handleNewMessage);
      socket.off('typing:start', handleTypingStart);
      socket.off('typing:stop', handleTypingStop);
    };
  }, [socket, chat]);

  useEffect(() => {
    setLocalMessages(messages);
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [localMessages]);

  const handleTypingStart = () => {
    if (socket && chat) {
      socket.emit('typing:start', { chatId: chat._id });
    }
  };

  const handleTypingStop = () => {
    if (socket && chat) {
      socket.emit('typing:stop', { chatId: chat._id });
    }
  };

  if (!chat) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center bg-[#050506] p-8 text-center">
        <div className="mb-6 rounded-2xl bg-cyan-500/10 p-5 ring-1 ring-cyan-500/20 shadow-lg shadow-cyan-500/5 transition-transform duration-300 hover:scale-105">
          <MessageCircle className="h-10 w-10 text-cyan-400" />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-white tracking-tight">Your Workspace</h3>
        <p className="max-w-sm text-sm text-neutral-500 leading-relaxed">
          Select a conversation from the sidebar or start a new message to begin collaborating.
        </p>
      </div>
    );
  }

  // Get chat display name and avatar
  const getChatName = (): string => {
    if (chat.isGroup) return chat.name || 'Group';
    const otherUser = chat.participants[0];
    return otherUser?.username || 'Unknown';
  };

  const getChatAvatar = (): string => {
    if (chat.isGroup) return chat.avatar || '';
    return chat.participants[0]?.avatar || '';
  };

  const getInitial = (): string => {
    const name = getChatName();
    return name[0]?.toUpperCase() || '?';
  };

  return (
    <div className="flex-1 flex flex-col bg-[#050506]">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] bg-[#0a0a0c]/80 backdrop-blur-md px-6 py-4 z-10 transition-colors">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#111114] border border-white/[0.06] shadow-sm overflow-hidden text-cyan-400 font-semibold text-lg">
            {getChatAvatar() ? (
              <Image
                src={getChatAvatar()}
                alt={getChatName()}
                width={44}
                height={44}
                className="w-full h-full object-cover"
                unoptimized
              />
            ) : (
              <span>{getInitial()}</span>
            )}
          </div>
          <div className="flex flex-col">
            <h2 className="text-white font-medium tracking-tight text-[15px]">{getChatName()}</h2>
            <p className="text-xs text-neutral-500 font-medium tracking-wide">
              {chat.isGroup ? `${chat.participants?.length} members` : 'Online'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
          <button type="button" className="rounded-xl p-2.5 text-neutral-400 transition-all hover:bg-white/[0.08] hover:text-cyan-400 active:scale-95 outline-none">
            <Phone className="h-[18px] w-[18px]" />
          </button>
          <button type="button" className="rounded-xl p-2.5 text-neutral-400 transition-all hover:bg-white/[0.08] hover:text-cyan-400 active:scale-95 outline-none">
            <Video className="h-[18px] w-[18px]" />
          </button>
          <div className="w-px h-5 bg-white/[0.08] mx-1 my-auto rounded-full" />
          <button type="button" className="rounded-xl p-2.5 text-neutral-400 transition-all hover:bg-white/[0.08] hover:text-cyan-400 active:scale-95 outline-none">
            <MoreVertical className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col pt-8">
        {localMessages.map((msg, index) => {
          const isOwn = msg.sender?._id === socket?.userId;
          const prevMsg = index > 0 ? localMessages[index - 1] : null;
          const nextMsg = index < localMessages.length - 1 ? localMessages[index + 1] : null;
          
          const isGroupedWithPrev = prevMsg && prevMsg.sender?._id === msg.sender?._id;
          const isGroupedWithNext = nextMsg && nextMsg.sender?._id === msg.sender?._id;

          const marginTop = isGroupedWithPrev ? 'mt-[3px]' : 'mt-6';
          const bubbleRadius = isOwn 
            ? `rounded-2xl ${isGroupedWithPrev ? 'rounded-tr-md' : ''} ${isGroupedWithNext ? 'rounded-br-md' : 'rounded-br-sm'}`
            : `rounded-2xl ${isGroupedWithPrev ? 'rounded-tl-md' : ''} ${isGroupedWithNext ? 'rounded-bl-md' : 'rounded-bl-sm'}`;
          
          return (
            <div key={msg._id} className={`flex ${marginTop} ${isOwn ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] sm:max-w-[70%] lg:max-w-[65%] ${isOwn ? 'flex-row-reverse' : ''}`}>
                
                {/* Avatar (aligned bottom of group) */}
                {!isOwn && (
                  <div className="w-8 shrink-0 flex flex-col justify-end pb-0.5">
                    {!isGroupedWithNext ? (
                      msg.sender?.avatar ? (
                        <Image src={msg.sender.avatar} alt="avatar" width={32} height={32} unoptimized className="w-8 h-8 rounded-full border border-white/5 object-cover shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-cyan-900/30 flex items-center justify-center border border-white/5 text-[11px] font-bold text-cyan-400 shrink-0">
                          {msg.sender?.username?.[0]?.toUpperCase() || '?'}
                        </div>
                      )
                    ) : (
                      <div className="w-8 h-8 shrink-0" />
                    )}
                  </div>
                )}
                
                <div className="flex flex-col min-w-0">
                  {/* Name (only show for incoming, first of group) */}
                  {!isOwn && !isGroupedWithPrev && (
                    <span className="mb-1 text-[12px] font-medium text-cyan-500/80 ml-1 leading-none tracking-tight">{msg.sender?.username}</span>
                  )}
                  
                  {/* Bubble */}
                  <div
                    className={`relative px-4 py-2.5 shadow-sm min-w-0 break-words ${
                      isOwn 
                        ? 'bg-[#1b7e85] text-white font-medium border border-[#208c94]' 
                        : 'border border-white/[0.04] bg-white/[0.03] text-neutral-200'
                    } ${bubbleRadius}`}
                  >
                    {/* Message content */}
                    {msg.type === 'image' ? (
                      msg.mediaUrl ? (
                        <Image
                          src={msg.mediaUrl}
                          alt="Image"
                          width={300}
                          height={300}
                          className="max-w-full sm:max-w-[300px] h-auto rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                          unoptimized
                        />
                      ) : (
                        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      )
                    ) : msg.type === 'voice' ? (
                      <audio controls className="max-w-[240px] h-9 outline-none">
                        <source src={msg.mediaUrl} type="audio/webm" />
                      </audio>
                    ) : (
                      <p className="text-[15px] leading-[1.6] whitespace-pre-wrap">{msg.content}</p>
                    )}
                    
                    {/* Timestamp inside bubble, pushed to right */}
                    <div
                      className={`mt-1 flex items-center justify-end gap-1.5 text-[10px] font-medium tracking-wide leading-none ${
                        isOwn ? 'text-cyan-100/60' : 'text-neutral-500'
                      }`}
                    >
                      <span>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {isOwn && msg.readBy?.length > 1 && (
                        <span>✓✓</span>
                      )}
                      {msg.edited && <span>(edited)</span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start mt-4">
            <div className="flex gap-3 max-w-[70%]">
              <div className="w-8 shrink-0 flex flex-col justify-end">
                <div className="w-8 h-8 rounded-full bg-[#111114] flex items-center justify-center border border-white/[0.04]">
                  <span className="text-xs font-bold text-neutral-500">
                    {typingUser?.[0]?.toUpperCase() || '?'}
                  </span>
                </div>
              </div>
              <div className="rounded-2xl rounded-bl-sm border border-white/[0.04] bg-white/[0.02] px-4 py-3.5 flex items-center gap-1.5 shadow-sm">
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} className="h-2" />
      </div>
      
      {/* Message Form */}
      {chat && (
        <MessageForm
          chatId={chat._id}
          onSendMessage={onSendMessage}
          onTypingStart={handleTypingStart}
          onTypingStop={handleTypingStop}
        />
      )}
    </div>
  );
}