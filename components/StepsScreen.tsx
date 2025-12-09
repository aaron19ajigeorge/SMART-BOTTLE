import React from 'react';
import { Activity, Target, TrendingUp, ChevronLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ScreenType, WeeklyStepData } from '../types';

interface StepsScreenProps {
  steps: number;
  onNavigate: (screen: ScreenType) => void;
}

const WEEKLY_DATA: WeeklyStepData[] = [
  { day: 'M', steps: 6500 },
  { day: 'T', steps: 8000 },
  { day: 'W', steps: 4500 },
  { day: 'T', steps: 9000 },
  { day: 'F', steps: 7500 },
  { day: 'S', steps: 5200 },
  { day: 'S', steps: 6000 },
];

export const StepsScreen: React.FC<StepsScreenProps> = ({ steps, onNavigate }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center text-slate-600 hover:text-slate-900 font-medium transition-colors mb-2"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back
      </button>
      
      {/* Hero Stats */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-400 rounded-3xl p-6 text-white shadow-lg shadow-emerald-200/50">
        <div className="flex items-start justify-between">
            <div>
                 <Activity className="w-8 h-8 mb-4 text-emerald-50" />
                 <h2 className="text-5xl font-bold tracking-tight mb-2">{steps.toLocaleString()}</h2>
                 <p className="text-lg font-medium text-emerald-50">steps today</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                 <div className="w-10 h-10 border-4 border-white/40 border-t-white rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold">52%</span>
                 </div>
            </div>
        </div>
        
        <div className="mt-6 flex items-center gap-2 bg-black/10 rounded-xl p-3 backdrop-blur-sm">
          <Target className="w-5 h-5 text-emerald-100" />
          <span className="text-sm font-medium text-emerald-50">Daily Goal: 10,000 steps</span>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 text-lg">Weekly Activity</h3>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                +12% vs last week
            </span>
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_DATA}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#94a3b8' }} 
                dy={10}
              />
              <Tooltip 
                cursor={{ fill: '#f1f5f9', radius: 4 }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="steps" radius={[4, 4, 4, 4]}>
                {WEEKLY_DATA.map((entry, index) => (
                    <Cell 
                        key={`cell-${index}`} 
                        fill={entry.steps === Math.max(...WEEKLY_DATA.map(d => d.steps)) ? '#10b981' : '#d1fae5'} 
                    />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Burn Stats */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between group hover:border-orange-200 transition-colors">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">Calories Burned</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-slate-800">284</p>
            <span className="text-sm text-slate-500 font-medium">kcal</span>
          </div>
        </div>
        <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center group-hover:bg-orange-100 transition-colors">
            <TrendingUp className="w-7 h-7 text-orange-500" />
        </div>
      </div>
    </div>
  );
};