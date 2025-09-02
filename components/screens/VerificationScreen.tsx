
import React, { useState } from 'react';

const VerificationScreen: React.FC = () => {
    const [fullName, setFullName] = useState('');
    const [reason, setReason] = useState('');
    const [socialLink, setSocialLink] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would submit to a backend.
        // Here, we just show an alert.
        alert('تم إرسال طلب التوثيق بنجاح. ستتم مراجعته من قبل الإدارة.');
        setFullName('');
        setReason('');
        setSocialLink('');
    };

    return (
        <div>
            <h2 className="text-xl font-bold mb-4 text-center">تقديم طلب توثيق</h2>
            <p className="text-gray-400 text-center mb-6">
                املأ البيانات التالية لمراجعة طلبك وتوثيق حسابك بالعلامة الزرقاء.
            </p>
            <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg space-y-4">
                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-1">الاسم الكامل (كما في الهوية)</label>
                    <input
                        type="text"
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        required
                    />
                </div>
                 <div>
                    <label htmlFor="reason" className="block text-sm font-medium text-gray-300 mb-1">سبب طلب التوثيق</label>
                    <textarea
                        id="reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full p-2 bg-gray-700 rounded border border-gray-600 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="مثال: أنا شخصية عامة، خادم في الكنيسة، إلخ."
                        required
                    />
                </div>
                 <div>
                    <label htmlFor="socialLink" className="block text-sm font-medium text-gray-300 mb-1">رابط حساب آخر موثق (اختياري)</label>
                    <input
                        type="url"
                        id="socialLink"
                        value={socialLink}
                        onChange={(e) => setSocialLink(e.target.value)}
                        className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="https://facebook.com/yourprofile"
                    />
                </div>

                 <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded transition duration-300">
                    إرسال الطلب
                </button>
            </form>
        </div>
    );
};

export default VerificationScreen;
