
import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import VerificationScreen from './screens/VerificationScreen';
import AdminPanel from './screens/AdminPanel';
import { useAppContext } from '../context/AppContext';

const MainLayout: React.FC = () => {
    const [activeTab, setActiveTab] = useState('home');
    const { currentUser } = useAppContext();

    const renderContent = () => {
        switch (activeTab) {
            case 'home':
                return <HomeScreen />;
            case 'profile':
                return <ProfileScreen user={currentUser!} />;
            case 'notifications':
                return <NotificationsScreen />;
            case 'verification':
                return <VerificationScreen />;
            case 'admin':
                return <AdminPanel />;
            default:
                return <HomeScreen />;
        }
    };
    
    const TabButton = ({ id, icon, label }: { id: string, icon: JSX.Element, label: string }) => (
         <button onClick={() => setActiveTab(id)} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 ${activeTab === id ? 'text-cyan-400' : 'text-gray-400'}`}>
            {icon}
            <span className="text-xs">{label}</span>
        </button>
    );

    return (
        <div className="w-full max-w-md mx-auto bg-gray-900 text-white min-h-screen flex flex-col">
            <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
                <h1 className="text-xl font-bold text-white">Beshoy Morad</h1>
                <h1 className="text-2xl font-bold text-cyan-400">اكليسيا</h1>
            </header>

            <main className="flex-grow p-4 overflow-y-auto">
                {renderContent()}
            </main>

            <footer className="grid grid-cols-5 gap-1 p-1 bg-gray-800 border-t border-gray-700 sticky bottom-0 z-10">
                <TabButton id="home" label="الرئيسية" icon={<HomeIcon />} />
                <TabButton id="profile" label="الملف الشخصي" icon={<ProfileIcon />} />
                <TabButton id="notifications" label="الاشعارات" icon={<NotificationIcon />} />
                <TabButton id="verification" label="توثيق" icon={<VerificationIcon />} />
                <TabButton id="admin" label="التحكم" icon={<AdminIcon />} />
            </footer>
        </div>
    );
};

// --- SVG Icons ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const NotificationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const VerificationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AdminIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

export default MainLayout;
