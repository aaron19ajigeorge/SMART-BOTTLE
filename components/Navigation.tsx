import React from 'react';
import { Droplet, Activity, Trophy } from 'lucide-react';
import { ScreenType } from '../types';

interface NavigationProps {
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeScreen, onNavigate }) => {
  return (
    <div className="bg-white border-t border-slate-100 px-6 py-4 flex justify-around items-center">
      <button 
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
          activeScreen === 'home' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Droplet className="w-6 h-6" />
        <span className="text-[10px] font-medium uppercase tracking-wide">Home</span>
      </button>
      
      <button 
        onClick={() => onNavigate('steps')}
        className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
          activeScreen === 'steps' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Activity className="w-6 h-6" />
        <span className="text-[10px] font-medium uppercase tracking-wide">Activity</span>
      </button>
      
      <button 
        onClick={() => onNavigate('achievements')}
        className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
          activeScreen === 'achievements' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Trophy className="w-6 h-6" />
        <span className="text-[10px] font-medium uppercase tracking-wide">Rewards</span>
      </button>
    </div>
  );
};