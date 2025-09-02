
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { User, Post, Notification } from '../types';
import { NotificationType } from '../types';

// --- MOCK DATA ---
const initialUsers: User[] = [
    { id: 'admin', name: 'Beshoy Morad', email: 'admin@eklesia.com', church: 'Coptic Orthodox Church', profilePicture: 'https://picsum.photos/seed/admin/200', coverPhoto: 'https://picsum.photos/seed/admin_cover/800/300', lastActive: new Date(), isVerified: true, friends: ['user1'], password: 'adminpassword' },
    { id: 'user1', name: 'John Doe', email: 'john@example.com', church: 'St. Mark Church', profilePicture: 'https://picsum.photos/seed/john/200', coverPhoto: 'https://picsum.photos/seed/john_cover/800/300', lastActive: new Date(Date.now() - 1000 * 60 * 7), isVerified: false, friends: ['admin'], password: 'password123' },
    { id: 'user2', name: 'Maria Garcia', email: 'maria@example.com', church: 'St. Mary Church', profilePicture: 'https://picsum.photos/seed/maria/200', coverPhoto: 'https://picsum.photos/seed/maria_cover/800/300', lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2), isVerified: true, friends: [], password: 'password123' },
];

const initialPosts: Post[] = [
    { id: 'post1', author: initialUsers[0], content: 'Welcome to Eklesia, the new Christian Social Network! This platform is developed by Beshoy Morad.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3), reactions: ['user1'] },
    { id: 'post2', author: initialUsers[1], content: 'Feeling blessed today! Just joined this amazing platform.', createdAt: new Date(Date.now() - 1000 * 60 * 30), reactions: [] },
];

const initialNotifications: Notification[] = [
    { id: 'notif1', type: NotificationType.FRIEND_REQUEST, fromUser: initialUsers[2], toUserId: 'admin', createdAt: new Date() }
];

// --- CONTEXT TYPE ---
interface AppContextType {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  notifications: Notification[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (userData: Omit<User, 'id' | 'lastActive' | 'isVerified' | 'friends'>) => boolean;
  updateUser: (updatedUser: User) => void;
  sendFriendRequest: (toUserId: string) => void;
  acceptFriendRequest: (notificationId: string) => void;
  declineFriendRequest: (notificationId: string) => void;
  createPost: (content: string) => void;
  toggleReaction: (postId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  useEffect(() => {
    if (currentUser) {
        const interval = setInterval(() => {
            setCurrentUser(prevUser => {
                if (!prevUser) return null;
                const updatedUser = { ...prevUser, lastActive: new Date() };
                setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
                return updatedUser;
            });
        }, 60000); // Update active status every minute
        return () => clearInterval(interval);
    }
  }, [currentUser]);


  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser({...user, lastActive: new Date()});
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const register = (userData: Omit<User, 'id' | 'lastActive' | 'isVerified' | 'friends'>): boolean => {
    if (users.some(u => u.email === userData.email)) {
      alert('هذا البريد الإلكتروني مسجل بالفعل.');
      return false;
    }
    const newUser: User = {
      ...userData,
      id: `user${Date.now()}`,
      lastActive: new Date(),
      isVerified: false,
      friends: [],
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const updateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    if (currentUser?.id === updatedUser.id) {
        setCurrentUser(updatedUser);
    }
  };

  const sendFriendRequest = (toUserId: string) => {
    if (!currentUser) return;
    const newNotification: Notification = {
      id: `notif${Date.now()}`,
      type: NotificationType.FRIEND_REQUEST,
      fromUser: currentUser,
      toUserId: toUserId,
      createdAt: new Date(),
    };
    setNotifications(prev => [newNotification, ...prev]);
    alert('تم إرسال طلب الصداقة.');
  };

  const acceptFriendRequest = (notificationId: string) => {
    if (!currentUser) return;
    const notif = notifications.find(n => n.id === notificationId);
    if (!notif) return;

    const fromUser = notif.fromUser;

    // Update current user's friends
    const updatedCurrentUser = { ...currentUser, friends: [...currentUser.friends, fromUser.id] };
    setCurrentUser(updatedCurrentUser);

    // Update both users in the main users list
    setUsers(prev => prev.map(u => {
      if (u.id === currentUser.id) return { ...u, friends: [...u.friends, fromUser.id] };
      if (u.id === fromUser.id) return { ...u, friends: [...u.friends, currentUser.id] };
      return u;
    }));

    // Remove notification
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };
    
  const declineFriendRequest = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const createPost = (content: string) => {
    if (!currentUser) return;
    const newPost: Post = {
        id: `post${Date.now()}`,
        author: currentUser,
        content,
        createdAt: new Date(),
        reactions: []
    };
    setPosts(prev => [newPost, ...prev]);
  };
    
  const toggleReaction = (postId: string) => {
      if (!currentUser) return;
      setPosts(prev => prev.map(p => {
          if (p.id === postId) {
              const hasReacted = p.reactions.includes(currentUser.id);
              if (hasReacted) {
                  return { ...p, reactions: p.reactions.filter(userId => userId !== currentUser.id) };
              } else {
                  return { ...p, reactions: [...p.reactions, currentUser.id] };
              }
          }
          return p;
      }));
  };

  return (
    <AppContext.Provider value={{ currentUser, users, posts, notifications, login, logout, register, updateUser, sendFriendRequest, acceptFriendRequest, declineFriendRequest, createPost, toggleReaction }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
