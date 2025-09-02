
import React from 'react';
import type { User } from '../../types';

interface ProfileScreenProps {
  user: User;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user }) => {

    const formatActivity = (lastActive: Date) => {
        const now = new Date();
        const diffSeconds = (now.getTime() - lastActive.getTime()) / 1000;
        if (diffSeconds < 60) return { text: 'متصل الآن', color: 'text-green-400' };
        if (diffSeconds < 3600) return { text: `كان نشطاً منذ ${Math.floor(diffSeconds / 60)} دقيقة`, color: 'text-gray-400' };
        return { text: 'غير متصل', color: 'text-gray-500' };
    };
    
    const activity = formatActivity(user.lastActive);

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="relative">
            <img src={user.coverPhoto} alt="Cover" className="w-full h-40 object-cover" />
            <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2">
                <img src={user.profilePicture} alt="Profile" className="w-28 h-28 rounded-full object-cover border-4 border-gray-800" />
            </div>
        </div>
        
        <div className="pt-20 pb-8 text-center">
             <div className="flex items-center justify-center">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                {user.isVerified && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zM10 14a4 4 0 100-8 4 4 0 000 8zm-1.07-4.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L10 10.586l-1.07-1.07z" clipRule="evenodd" />
                    </svg>
                )}
            </div>
            <p className={`text-sm mt-1 ${activity.color}`}>{activity.text}</p>
        </div>

        <div className="p-6 border-t border-gray-700">
            <h3 className="text-lg font-semibold text-gray-300 mb-4">معلومات</h3>
            <div className="space-y-3">
                <div className="flex">
                    <span className="w-24 text-gray-400">الكنيسة</span>
                    <span className="font-medium">{user.church}</span>
                </div>
                <div className="flex">
                    <span className="w-24 text-gray-400">الأصدقاء</span>
                    <span className="font-medium">{user.friends.length}</span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProfileScreen;
