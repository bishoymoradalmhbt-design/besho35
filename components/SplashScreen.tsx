
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-between h-screen bg-gray-900 text-white p-8 animate-fadeIn">
      <div className="text-center">
        <h1 className="text-6xl font-bold">اكليسيا</h1>
        <p className="text-2xl mt-2 text-gray-300">الشبكة الاجتماعية المسيحية</p>
      </div>
      
      <div className="text-center my-8">
        <blockquote className="text-xl italic border-r-4 border-yellow-400 pr-4">
          "لأَنَّهُ حَيْثُمَا اجْتَمَعَ اثْنَانِ أَوْ ثَلاَثَةٌ بِاسْمِي فَهُنَاكَ أَكُونُ فِي وَسْطِهِمْ"
        </blockquote>
        <p className="mt-2 text-gray-400">(متى 18: 20)</p>
      </div>
      
      <div className="text-center">
        <p className="text-lg text-gray-400">From "beshoy morad"</p>
      </div>
    </div>
  );
};

export default SplashScreen;
