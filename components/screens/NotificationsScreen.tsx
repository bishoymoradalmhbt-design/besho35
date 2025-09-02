
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { NotificationType } from '../../types';

const NotificationsScreen: React.FC = () => {
  const { notifications, currentUser, acceptFriendRequest, declineFriendRequest } = useAppContext();

  const myNotifications = notifications.filter(n => n.toUserId === currentUser?.id);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">الإشعارات</h2>
      {myNotifications.length === 0 ? (
        <p className="text-gray-400 text-center">لا يوجد إشعارات جديدة.</p>
      ) : (
        <div className="space-y-3">
          {myNotifications.map(notif => {
            if (notif.type === NotificationType.FRIEND_REQUEST) {
              return (
                <div key={notif.id} className="bg-gray-800 p-4 rounded-lg flex items-center justify-between">
                  <div className="flex items-center">
                    <img src={notif.fromUser.profilePicture} alt={notif.fromUser.name} className="w-12 h-12 rounded-full object-cover"/>
                    <p className="mr-3">
                      <span className="font-bold">{notif.fromUser.name}</span> أرسل لك طلب صداقة.
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => acceptFriendRequest(notif.id)} className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-1 rounded-full">قبول</button>
                    <button onClick={() => declineFriendRequest(notif.id)} className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-1 rounded-full">رفض</button>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
      )}
    </div>
  );
};

export default NotificationsScreen;
