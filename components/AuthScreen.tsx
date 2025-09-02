
import React, { useState, useRef } from 'react';
import { useAppContext } from '../context/AppContext';

const AuthScreen: React.FC = () => {
  const { register } = useAppContext();
  const [name, setName] = useState('');
  const [church, setChurch] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profilePic, setProfilePic] = useState<string>('https://picsum.photos/seed/placeholder_avatar/200');
  const [coverPhoto, setCoverPhoto] = useState<string>('https://picsum.photos/seed/placeholder_cover/800/300');
  
  const profilePicRef = useRef<HTMLInputElement>(null);
  const coverPhotoRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setter(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !church || !email || !password) {
      alert('يرجى ملء جميع الحقول.');
      return;
    }
    register({ name, church, email, password, profilePicture: profilePic, coverPhoto });
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
            <div className="bg-green-600 text-white text-center p-2 font-bold">
                بوابة التقديم الالكتروني لموقع اكليسيا
            </div>
            <div className="bg-yellow-400 text-black text-center p-2 text-sm">
                لقد تم تحديث الموقع برجاء تحديث بياناتك بشكل صحيح, يرجى تفعيل الايميل الموحد لاظهار بياناتك بشكل صحيح
            </div>
        </div>

      <div className="w-full max-w-md bg-gray-800 text-white rounded-lg shadow-lg p-8 mt-4 border-2 border-black">
        <h2 className="text-2xl font-bold text-center mb-6">إنشاء حساب جديد</h2>
        <form onSubmit={handleSubmit}>
            <div className="flex flex-col items-center mb-6">
                <img src={profilePic} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-gray-600" />
                <button type="button" onClick={() => profilePicRef.current?.click()} className="text-sm text-cyan-400 mt-2 hover:underline">تغيير الصورة الشخصية</button>
                <input type="file" ref={profilePicRef} onChange={(e) => handleFileChange(e, setProfilePic)} className="hidden" accept="image/*" />
            </div>

            <div className="mb-4">
                <img src={coverPhoto} alt="Cover" className="w-full h-32 object-cover rounded-md border-2 border-gray-600" />
                <button type="button" onClick={() => coverPhotoRef.current?.click()} className="text-sm text-cyan-400 mt-2 hover:underline">تغيير صورة الغلاف</button>
                <input type="file" ref={coverPhotoRef} onChange={(e) => handleFileChange(e, setCoverPhoto)} className="hidden" accept="image/*" />
            </div>

            <div className="space-y-4">
                <input type="text" placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                <input type="text" placeholder="الكنيسة" value={church} onChange={(e) => setChurch(e.target.value)} className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                <input type="email" placeholder="البريد الالكتروني" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                <input type="password" placeholder="انشاء كلمة مرور قوية" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            
            <p className="text-xs text-gray-400 mt-4 text-center">ملحوظة: سيطلب منك الموقع كلمة المرور هذه لتسجيل الدخول لاحقاً.</p>

            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded mt-6 transition duration-300">
            تسجيل
            </button>
        </form>
      </div>
    </div>
  );
};

export default AuthScreen;
