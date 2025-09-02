
export interface User {
  id: string;
  name: string;
  email: string;
  church: string;
  profilePicture: string;
  coverPhoto: string;
  password?: string; // Should not be stored in frontend state long-term
  lastActive: Date;
  isVerified: boolean;
  friends: string[]; // array of user ids
}

export enum NotificationType {
  FRIEND_REQUEST = 'FRIEND_REQUEST',
  REACTION = 'REACTION',
}

export interface Notification {
  id: string;
  type: NotificationType;
  fromUser: User;
  toUserId: string;
  createdAt: Date;
}

export interface Post {
    id: string;
    author: User;
    content: string;
    createdAt: Date;
    reactions: string[]; // array of user ids
}
