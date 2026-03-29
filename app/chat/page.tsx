'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuthStore } from '@/store/authStore';
import { getChats, getMessages, api } from '@/lib/api';
import { initSocket } from '@/lib/socket';
import ChatList from '@/components/ChatList';
import ChatWindow from '@/components/ChatWindow';
import { useRouter } from 'next/navigation';
import { Chat, Message } from '@/types';

interface MessageSendAck {
  success?: boolean;
  error?: string;
}

export default function ChatPage() {
  const { user, token } = useAuthStore();
  const router = useRouter();
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [socket, setSocket] = useState<ReturnType<typeof initSocket> | null>(null);

  const loadChats = useCallback(async () => {
    try {
      const response = await getChats();
      console.log('CHATS API RESPONSE:', response.data);
      const loadedChats = Array.isArray(response.data) ? response.data : response.data.chats || [];
      setChats(loadedChats);
    } catch (error: any) {
      console.error('Failed to load chats:', error);
    }
  }, []);

  const loadMessages = useCallback(async (chatId: string) => {
    try {
      const response = await getMessages(chatId);
      setMessages(response.data.messages);
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (token) {
      const sock = initSocket(token);
      queueMicrotask(() => {
        setSocket(sock);
        void loadChats();
      });
    }
  }, [user, token, router, loadChats]);

  const selectChat = (chat: Chat) => {
    setActiveChat(chat);
    void loadMessages(chat._id);

    if (socket) {
      socket.emit('chat:join', chat._id);
    }
  };

  const sendMessage = async (content: string, type: string = 'text', media?: File) => {
    if (!socket || !activeChat) return;

    if (media) {
      const formData = new FormData();
      formData.append('file', media);

      let endpoint = '';
      if (type === 'image') endpoint = `/messages/${activeChat._id}/image`;
      else if (type === 'voice') endpoint = `/messages/${activeChat._id}/voice`;
      else endpoint = `/messages/${activeChat._id}/file`;

      try {
        await api.post(endpoint, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } catch (error) {
        console.error('Upload error:', error);
      }
    } else {
      socket.emit(
        'message:send',
        {
          chatId: activeChat._id,
          content,
          type: 'text',
        },
        (response: MessageSendAck) => {
          if (!response?.success) {
            console.error('Send failed:', response?.error);
          }
        }
      );
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen bg-[#050506]">
      <ChatList chats={chats} activeChat={activeChat} onSelectChat={selectChat} />
      <ChatWindow
        chat={activeChat}
        messages={messages}
        onSendMessage={sendMessage}
        socket={socket}
      />
    </div>
  );
}
