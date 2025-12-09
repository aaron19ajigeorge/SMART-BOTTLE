import React from 'react';
import { Trophy, ChevronLeft, Lock } from 'lucide-react';
import { ScreenType, Achievement } from '../types';

interface AchievementsScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const ACHIEVEMENTS_DATA: Achievement[] = [
  { id: '1', title: '7-Day Streak', desc: 'Stayed hydrated for 7 days', unlocked: true, icon: '🔥' },
  { id: '2', title: 'Early Bird', desc: 'Drank water before 8am', unlocked: true, icon: '🌅' },
  { id: '3', title: 'Step Master', desc: 'Hit 10K steps in a day', unlocked: true, icon: '👟' },
  { id: '4', title: 'Hydration Hero', desc: 'Met weekly water goal', unlocked: true, icon: '💧' },
  { id: '5', title: 'Music Lover', desc: 'Listened while working out', unlocked: false, icon: '🎵' },
  { id: '6', title: 'Month Champion', desc: '30-day consistency streak', unlocked: false, icon: '🏆' },
];

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center text-slate-600 hover:text-slate-900 font-medium transition-colors mb-2"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back
      </button>

      <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-lg shadow-orange-200/50 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <Trophy className="w-10 h-10 mb-4 text-white" />
          <h2 className="text-3xl font-bold mb-2">Achievements</h2>
          <p className="text-sm font-medium text-orange-50">You've unlocked 4/6 badges!</p>
          
          <div className="mt-6 w-full bg-black/10 rounded-full h-2">
            <div className="bg-white h-full rounded-full w-2/3 shadow-[0_0_10px_rgba(255,255,255,0.4)]"></div>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {ACHIEVEMENTS_DATA.map((achievement) => (
          <div 
            key={achievement.id}
            className={`rounded-2xl p-4 border transition-all duration-300 relative overflow-hidden ${
              achievement.unlocked 
                ? 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:scale-[1.01]' 
                : 'bg-slate-50 border-slate-100 opacity-70 grayscale-[0.5]'
            }`}
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                  achievement.unlocked ? 'bg-gradient-to-br from-slate-50 to-slate-100' : 'bg-slate-200'
              }`}>
                {achievement.icon}
              </div>
              
              <div className="flex-1">
                <p className={`font-semibold ${achievement.unlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                  {achievement.title}
                </p>
                <p className="text-xs text-slate-500 mt-1">{achievement.desc}</p>
              </div>
              
              <div className="flex-shrink-0">
                {achievement.unlocked ? (
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-xs">✓</span>
                  </div>
                ) : (
                  <Lock className="w-5 h-5 text-slate-400" />
                )}
              </div>
            </div>
            
            {achievement.unlocked && (
                <div className="absolute right-0 top-0 w-16 h-16 bg-gradient-to-bl from-green-400/10 to-transparent rounded-bl-3xl -mr-4 -mt-4"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};