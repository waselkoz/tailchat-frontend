'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Phone, Video, Info, MoreVertical } from 'lucide-react';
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
      <div className="flex flex-1 items-center justify-center text-neutral-500">
        Select a conversation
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
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0a0a0c] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 ring-1 ring-white/[0.08]">
            {getChatAvatar() ? (
              <Image
                src={getChatAvatar()}
                alt={getChatName()}
                width={40}
                height={40}
                className="w-full h-full rounded-full object-cover"
                unoptimized
              />
            ) : (
              <span className="font-bold text-white">{getInitial()}</span>
            )}
          </div>
          <div>
            <h2 className="text-white font-medium">{getChatName()}</h2>
            <p className="text-xs text-neutral-500">
              {chat.isGroup ? `${chat.participants?.length} members` : 'Online'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-1">
          <button type="button" className="rounded-lg p-2 text-neutral-500 transition hover:bg-white/[0.05] hover:text-white">
            <Phone className="h-5 w-5" />
          </button>
          <button type="button" className="rounded-lg p-2 text-neutral-500 transition hover:bg-white/[0.05] hover:text-white">
            <Video className="h-5 w-5" />
          </button>
          <button type="button" className="rounded-lg p-2 text-neutral-500 transition hover:bg-white/[0.05] hover:text-white">
            <Info className="h-5 w-5" />
          </button>
          <button type="button" className="rounded-lg p-2 text-neutral-500 transition hover:bg-white/[0.05] hover:text-white">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {localMessages.map((msg) => {
          const isOwn = msg.sender?._id === socket?.userId;
          
          return (
            <div key={msg._id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-2 max-w-[70%] ${isOwn ? 'flex-row-reverse' : ''}`}>
                {!isOwn && (
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold">
                      {msg.sender?.username?.[0]?.toUpperCase() || '?'}
                    </span>
                  </div>
                )}
                
                <div
                  className={`rounded-2xl px-4 py-2 ${
                    isOwn ? 'bg-cyan-700 text-white' : 'border border-white/[0.06] bg-white/[0.06] text-neutral-200'
                  }`}
                >
                  {!isOwn && (
                    <p className="mb-1 text-xs text-cyan-400/90">{msg.sender?.username}</p>
                  )}
                  
                  {/* Message content */}
                  {msg.type === 'image' ? (
                    msg.mediaUrl ? (
                      <Image
                        src={msg.mediaUrl}
                        alt="Image"
                        width={200}
                        height={200}
                        className="max-w-[200px] h-auto rounded-lg cursor-pointer hover:opacity-90"
                        unoptimized
                      />
                    ) : (
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    )
                  ) : msg.type === 'voice' ? (
                    <audio controls className="max-w-[200px] h-8">
                      <source src={msg.mediaUrl} type="audio/webm" />
                    </audio>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  )}
                  
                  {/* Timestamp and status */}
                  <div
                    className={`mt-1 flex items-center gap-1 text-[10px] ${
                      isOwn ? 'text-cyan-100/80' : 'text-neutral-500'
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
          );
        })}
        
        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
              <span className="text-xs font-bold">{typingUser?.[0] || '?'}</span>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-2">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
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