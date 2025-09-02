
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import type { User } from '../../types';

const AdminPanel: React.FC = () => {
    const { users, updateUser } = useAppContext();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would be a secure check.
        if (password === 'adminpassword') { // Simple password check
            setIsAuthenticated(true);
        } else {
            alert('كلمة المرور غير صحيحة.');
        }
    };

    const toggleVerification = (user: User) => {
        const updatedUser = { ...user, isVerified: !user.isVerified };
        updateUser(updatedUser);
    };

    if (!isAuthenticated) {
        return (
            <div className="bg-gray-800 p-6 rounded-lg text-center">
                <h2 className="text-xl font-bold mb-4">التحكم الكلي</h2>
                <p className="text-gray-400 mb-4">هذه المنطقة محمية. يرجى إدخال كلمة المرور للمتابعة.</p>
                <form onSubmit={handlePasswordSubmit} className="flex flex-col items-center space-y-3">
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="كلمة المرور"
                        className="p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded">
                        دخول
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">لوحة التحكم - المستخدمون</h2>
            <p className="text-gray-400 mb-4 text-sm">هنا يمكنك إدارة جميع المستخدمين المسجلين في النظام. يستخدم الذكاء الاصطناعي لتنظيم البيانات وعرضها بدلاً من قاعدة البيانات التقليدية.</p>
            <div className="space-y-3">
                {users.map(user => (
                    <div key={user.id} className="bg-gray-800 p-3 rounded-lg flex items-center justify-between">
                        <div className="flex items-center">
                             <img src={user.profilePicture} alt={user.name} className="w-12 h-12 rounded-full object-cover"/>
                            <div className="mr-3">
                                <div className="flex items-center">
                                    <p className="font-semibold">{user.name}</p>
                                    {user.isVerified && (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zM10 14a4 4 0 100-8 4 4 0 000 8zm-1.07-4.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L10 10.586l-1.07-1.07z" clipRule="evenodd" /></svg>
                                    )}
                                </div>
                                <p className="text-xs text-gray-400">{user.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                             <button 
                                onClick={() => toggleVerification(user)}
                                className={`text-sm px-3 py-1 rounded-full ${user.isVerified ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                             >
                                {user.isVerified ? 'إلغاء التوثيق' : 'توثيق'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminPanel;
