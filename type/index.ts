export interface User {
  _id: string;
  username: string;
  email: string;
  avatar: string;
  status: string;
  bio?: string;
  followers?: string[];
  following?: string[];
  lastSeen?: string;
}

export interface Message {
  _id: string;
  chatId: string;
  sender: User;
  content: string;
  type: 'text' | 'image' | 'voice' | 'video' | 'file';
  mediaUrl?: string;
  mediaDuration?: number;
  mediaSize?: number;
  readBy: string[];
  deliveredTo: string[];
  replyTo?: string;
  reactions?: { user: string; emoji: string }[];
  comments?: { user: string; content: string; createdAt: string }[];
  edited: boolean;
  editedAt?: string;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Chat {
  _id: string;
  participants: User[];
  isGroup: boolean;
  name?: string;
  avatar?: string;
  admin?: string;
  lastMessage?: Message;
  unreadCount?: number;
  createdAt: string;
  updatedAt: string;
}