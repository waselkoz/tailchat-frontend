import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (data: { username: string; email: string; password: string }) =>
  api.post('/auth/register', data);
export const login = (data: { email: string; password: string }) =>
  api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');
export const getUserById = (id: string) => api.get(`/users/${id}`);
export const getUserProfileRooms = (id: string) => api.get(`/chats/user/${id}/rooms`);
export const getUsers = () => api.get('/users');
export const searchUsers = (q: string) => api.get(`/users/search?q=${q}`);
export const updateStatus = (status: string) => api.patch('/users/status', { status });
export const followUser = (userId: string) => api.post(`/users/${userId}/follow`);
export const unfollowUser = (userId: string) => api.delete(`/users/${userId}/follow`);
export const getChats = () => api.get('/chats');
export const getPublicRooms = (page = 1, search = '') =>
  api.get(`/chats/rooms/public?page=${page}&search=${search}`);
export const getRoomDetails = (roomId: string) => api.get(`/chats/rooms/${roomId}`);
export const createPrivateChat = (userId: string) => api.post('/chats/private', { userId });
export const createGroupChat = (data: { name: string; participants: string[]; description?: string; isPublic?: boolean }) =>
  api.post('/chats/group', data);
export const joinRoom = (roomId: string) => api.post(`/chats/rooms/${roomId}/join`);
export const leaveRoom = (roomId: string) => api.post(`/chats/rooms/${roomId}/leave`);
export const getMessages = (chatId: string, limit = 50) =>
  api.get(`/chats/${chatId}/messages?limit=${limit}`);
export const getFeed = (limit = 20) => api.get(`/tails/feed?limit=${limit}`);
export const createTail = (data: { content: string; title?: string; tags?: string[] }) =>
  api.post('/tails/tail', data);
export const reactToTail = (tailId: string, emoji: string) =>
  api.post(`/tails/tail/${tailId}/react`, { emoji });
export const commentOnTail = (tailId: string, content: string) =>
  api.post(`/tails/tail/${tailId}/comment`, { content });

export { api };
export default api;