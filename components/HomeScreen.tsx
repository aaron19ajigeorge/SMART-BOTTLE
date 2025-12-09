import React from 'react';
import { Battery, Droplet, Activity, Music, Trophy } from 'lucide-react';
import { ScreenType } from '../types';

interface HomeScreenProps {
  waterIntake: number;
  dailyGoal: number;
  onLogDrink: () => void;
  onNavigate: (screen: ScreenType) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  steps: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  waterIntake,
  dailyGoal,
  onLogDrink,
  onNavigate,
  musicPlaying,
  onToggleMusic,
  steps,
}) => {
  const progress = Math.min((waterIntake / dailyGoal) * 100, 100);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Stats */}
      <div className="bg-gradient-to-br from-blue-600 to-cyan-400 rounded-3xl p-6 text-white shadow-lg shadow-blue-200/50 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 bg-white/10 rounded-full -mr-4 -mt-4 blur-2xl group-hover:bg-white/20 transition-all duration-700"></div>
        
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div>
            <p className="text-sm font-medium text-blue-50">Today's Goal</p>
            <div className="flex items-baseline gap-1">
              <h2 className="text-4xl font-bold tracking-tight">{waterIntake}</h2>
              <span className="text-xl opacity-80">ml</span>
            </div>
            <p className="text-sm text-blue-50 mt-1">Target: {dailyGoal}ml</p>
          </div>
          <div className="text-right flex flex-col items-end">
            <Battery className="w-6 h-6 mb-1 text-blue-50" />
            <p className="text-xs font-medium text-blue-50">85%</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="relative z-10">
          <div className="flex justify-between text-xs font-medium mb-2 text-blue-50">
            <span>Hydration Level</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-black/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
            <div 
              className="bg-white h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={onLogDrink}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group"
        >
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
            <Droplet className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-slate-800">Log Drink</p>
            <p className="text-xs text-slate-500 mt-1">+250ml quick add</p>
          </div>
        </button>
        
        <button 
          onClick={() => onNavigate('steps')}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-green-100 hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group"
        >
          <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:bg-emerald-100 transition-colors">
            <Activity className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-slate-800">Steps</p>
            <p className="text-xs text-slate-500 mt-1">{steps.toLocaleString()} today</p>
          </div>
        </button>
        
        <button 
          onClick={onToggleMusic}
          className={`rounded-2xl p-5 shadow-sm border hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group text-left ${
            musicPlaying 
              ? 'bg-purple-600 border-purple-600 ring-4 ring-purple-100' 
              : 'bg-white border-slate-100 hover:border-purple-100'
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
            musicPlaying ? 'bg-white/20' : 'bg-purple-50 group-hover:bg-purple-100'
          }`}>
            <Music className={`w-6 h-6 ${musicPlaying ? 'text-white' : 'text-purple-600'}`} />
          </div>
          <div>
            <p className={`font-semibold ${musicPlaying ? 'text-white' : 'text-slate-800'}`}>Music</p>
            <p className={`text-xs mt-1 ${musicPlaying ? 'text-purple-100' : 'text-slate-500'}`}>
              {musicPlaying ? 'Now Playing' : 'Paused'}
            </p>
          </div>
        </button>
        
        <button 
          onClick={() => onNavigate('achievements')}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-amber-100 hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group"
        >
          <div className="bg-amber-50 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:bg-amber-100 transition-colors">
            <Trophy className="w-6 h-6 text-amber-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-slate-800">Rewards</p>
            <p className="text-xs text-slate-500 mt-1">12 earned</p>
          </div>
        </button>
      </div>

      {/* Smart Reminder */}
      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-5 border border-blue-100 flex items-start gap-4 shadow-sm">
        <div className="bg-white p-2 rounded-full shadow-sm">
           <span className="text-xl">💧</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800 mb-1">Time to hydrate!</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            You haven't logged water in 2 hours. Maintaining hydration improves focus by 20%.
          </p>
        </div>
      </div>
    </div>
  );
};