import React from 'react';
import { Heart, Flame, Star, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header: React.FC = () => {
  const { userProgress } = useApp();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="text-3xl font-bold text-duo-green">
            <span className="bg-gradient-to-r from-duo-green to-duo-blue bg-clip-text text-transparent">
              AlgebraLingo
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          {/* Streak */}
          <div className="flex items-center space-x-2 bg-orange-50 px-3 py-2 rounded-full">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="font-bold text-orange-600">{userProgress.streak}</span>
          </div>

          {/* XP and Level */}
          <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-2 rounded-full">
            <Trophy className="w-5 h-5 text-yellow-600" />
            <span className="font-bold text-yellow-700">
              Lv. {userProgress.level}
            </span>
          </div>

          <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full">
            <Star className="w-5 h-5 text-duo-blue" />
            <span className="font-bold text-duo-blue">{userProgress.xp} XP</span>
          </div>

          {/* Hearts */}
          <div className="flex items-center space-x-1 bg-red-50 px-3 py-2 rounded-full">
            {Array.from({ length: userProgress.maxHearts }).map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 ${
                  i < userProgress.hearts
                    ? 'text-duo-red fill-duo-red'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
