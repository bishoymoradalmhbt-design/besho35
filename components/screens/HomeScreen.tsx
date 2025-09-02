
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import type { Post as PostType, User } from '../../types';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';

// --- Reusable Components defined outside ---
const formatTimeAgo = (date: Date) => {
    return formatDistanceToNow(date, { addSuffix: true, locale: ar });
};

const formatActivity = (lastActive: Date) => {
    const now = new Date();
    const diffSeconds = (now.getTime() - lastActive.getTime()) / 1000;
    if (diffSeconds < 60) return <span className="text-green-400">متصل الآن</span>;
    if (diffSeconds < 3600) return `كان نشطاً منذ ${Math.floor(diffSeconds / 60)} د`;
    if (diffSeconds < 86400) return `كان نشطاً منذ ${Math.floor(diffSeconds / 3600)} س`;
    return `كان نشطاً منذ ${Math.floor(diffSeconds / 86400)} ي`;
};

interface PostCardProps {
    post: PostType;
    onToggleReaction: (postId: string) => void;
    currentUserId: string | null;
}
const PostCard: React.FC<PostCardProps> = ({ post, onToggleReaction, currentUserId }) => {
    const hasReacted = currentUserId ? post.reactions.includes(currentUserId) : false;

    return (
        <div className="bg-gray-800 rounded-lg p-4 mb-4">
            <div className="flex items-center mb-3">
                <img src={post.author.profilePicture} alt={post.author.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="mr-3">
                    <div className="flex items-center">
                       <p className="font-bold">{post.author.name}</p>
                        {post.author.isVerified && <VerifiedBadge />}
                        {post.author.id === 'admin' && <span className="text-xs bg-cyan-600 text-white px-2 py-0.5 rounded-full mr-2">الادارة</span>}
                    </div>
                    <p className="text-sm text-gray-400">{formatTimeAgo(post.createdAt)}</p>
                </div>
            </div>
            <p className="mb-3 whitespace-pre-wrap">{post.content}</p>
            <div className="flex items-center justify-between text-gray-400">
                <button onClick={() => onToggleReaction(post.id)} className={`flex items-center space-x-1 hover:text-white ${hasReacted ? 'text-cyan-400' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.787l.25.125a2 2 0 002.29-1.787v-8.63a2 2 0 00-2-2 2 2 0 00-2 2v1.333H4V10.333zM10 17a2 2 0 002-2v-6.333a2 2 0 00-2-2 2 2 0 00-2 2v6.333a2 2 0 002 2z" /></svg>
                    <span>تفاعل</span>
                </button>
                 {post.reactions.length > 0 && (
                    <span className="text-sm">
                        {`تم التفاعل بواسطة ${post.reactions.length} ${post.reactions.length === 1 ? 'شخص' : 'أشخاص'}`}
                    </span>
                )}
            </div>
        </div>
    );
};

const UserSearchResult: React.FC<{ user: User, onAddFriend: (userId: string) => void }> = ({ user, onAddFriend }) => (
    <div className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
        <div className="flex items-center">
            <img src={user.profilePicture} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
            <div className="mr-3">
                <div className="flex items-center">
                  <p className="font-semibold">{user.name}</p>
                   {user.isVerified && <VerifiedBadge />}
                </div>
                <p className="text-xs text-gray-400">{formatActivity(user.lastActive)}</p>
            </div>
        </div>
        <button onClick={() => onAddFriend(user.id)} className="bg-cyan-600 hover:bg-cyan-700 text-white text-sm px-3 py-1 rounded-full">إضافة صديق</button>
    </div>
);
const VerifiedBadge = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400 mr-1" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zM10 14a4 4 0 100-8 4 4 0 000 8zm-1.07-4.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L10 10.586l-1.07-1.07z" clipRule="evenodd" />
    </svg>
);


// --- Main Component ---
const HomeScreen: React.FC = () => {
    const { users, currentUser, posts, createPost, toggleReaction, sendFriendRequest } = useAppContext();
    const [searchQuery, setSearchQuery] = useState('');
    const [postContent, setPostContent] = useState('');

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        user.id !== currentUser?.id &&
        searchQuery.length > 0
    );
    
    const handlePostSubmit = () => {
        if (postContent.trim()) {
            createPost(postContent);
            setPostContent('');
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-3 rounded-lg">
                <input
                    type="text"
                    placeholder="ابحث عن مستخدمين..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
            </div>

            {searchQuery.length > 0 && (
                <div className="space-y-3">
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map(user => <UserSearchResult key={user.id} user={user} onAddFriend={sendFriendRequest}/>)
                    ) : (
                        <p className="text-center text-gray-400">لا يوجد نتائج بحث.</p>
                    )}
                </div>
            )}
            
             <div className="bg-gray-800 p-4 rounded-lg">
                <textarea
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="بماذا تفكر؟"
                    className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <button onClick={handlePostSubmit} className="mt-2 w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded transition duration-300">
                    نشر
                </button>
            </div>


            <div>
                {posts.map(post => (
                    <PostCard key={post.id} post={post} onToggleReaction={toggleReaction} currentUserId={currentUser?.id || null} />
                ))}
            </div>
             <p className="text-center text-gray-500 text-sm mt-4">ملحوظة: هذه الصفحة الرئيسية، يمكنك البحث عن اصدقاء جدد ونشر ما تريد.</p>
        </div>
    );
};

export default HomeScreen;
