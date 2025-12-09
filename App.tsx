import React, { useState } from 'react';
import { Bluetooth, Battery, Wifi, ChevronDown } from 'lucide-react';
import { ScreenType } from './types';
import { HomeScreen } from './components/HomeScreen';
import { StepsScreen } from './components/StepsScreen';
import { AchievementsScreen } from './components/AchievementsScreen';
import { Navigation } from './components/Navigation';
import { SmartBottle3D } from './components/SmartBottle3D';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('home');
  const [waterIntake, setWaterIntake] = useState(1500);
  const [dailyGoal] = useState(2500);
  const [steps, setSteps] = useState(5247);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [bluetoothConnected, setBluetoothConnected] = useState(true);

  const handleLogDrink = () => {
    setWaterIntake(prev => Math.min(prev + 250, dailyGoal));
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return (
          <HomeScreen 
            waterIntake={waterIntake}
            dailyGoal={dailyGoal}
            onLogDrink={handleLogDrink}
            onNavigate={setActiveScreen}
            musicPlaying={musicPlaying}
            onToggleMusic={() => setMusicPlaying(!musicPlaying)}
            steps={steps}
          />
        );
      case 'steps':
        return (
          <StepsScreen 
            steps={steps} 
            onNavigate={setActiveScreen} 
          />
        );
      case 'achievements':
        return (
          <AchievementsScreen 
            onNavigate={setActiveScreen} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-800" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      
      {/* Navbar / Header */}
      <nav className="p-6 text-white/90 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">💧</div>
            HYDRO<span className="opacity-70 font-light">SMART</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Specs</a>
            <a href="#" className="hover:text-white transition-colors">App</a>
        </div>
        <button className="bg-white text-[#667eea] px-5 py-2 rounded-full font-semibold text-sm shadow-lg hover:bg-opacity-90 transition-all">
            Pre-order Now
        </button>
      </nav>

      <main className="max-w-[1600px] mx-auto p-4 lg:p-12">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            {/* Left Column: 3D Visualization */}
            <div className="order-2 xl:order-1 flex flex-col items-center">
                <div className="relative z-10">
                    <SmartBottle3D waterIntake={waterIntake} dailyGoal={dailyGoal} />
                </div>
                
                {/* Reflection/Shadow under bottle */}
                <div className="w-64 h-8 bg-black/20 blur-xl rounded-[100%] -mt-12 xl:-mt-20"></div>
            </div>

            {/* Right Column: Interactive Phone + Features */}
            <div className="order-1 xl:order-2 flex flex-col md:flex-row gap-8 xl:gap-16 items-center md:items-start justify-center">
                
                {/* Phone Simulator */}
                <div className="relative w-full max-w-[380px] flex-shrink-0 perspective-1000 group">
                     {/* Phone Shadow/Glow */}
                    <div className="absolute -inset-4 bg-gradient-to-tr from-purple-500/50 to-blue-500/50 rounded-[3.5rem] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                    
                    <div className="bg-slate-900 rounded-[3rem] p-3 shadow-2xl relative border-4 border-slate-800 ring-1 ring-slate-950/50 transform transition-transform duration-500 group-hover:rotate-y-2 group-hover:rotate-x-2">
                        {/* Side Buttons */}
                        <div className="absolute top-28 -right-2 w-1 h-20 bg-slate-800 rounded-r-md"></div>
                        <div className="absolute top-28 -left-2 w-1 h-12 bg-slate-800 rounded-l-md"></div>
                        <div className="absolute top-44 -left-2 w-1 h-12 bg-slate-800 rounded-l-md"></div>

                        {/* Screen Container */}
                        <div className="bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col h-[750px] w-full relative">
                             {/* Dynamic Island */}
                            <div className="absolute top-0 left-0 right-0 h-14 z-50 flex justify-center items-start pt-2 pointer-events-none">
                                <div className="bg-black w-28 h-7 rounded-full flex items-center justify-center relative">
                                    <div className="w-2 h-2 rounded-full bg-slate-800 absolute right-4"></div>
                                </div>
                            </div>

                            {/* Status Bar */}
                            <div className="px-7 pt-4 pb-2 flex justify-between items-center text-slate-900 z-40 bg-slate-50/80 backdrop-blur-md sticky top-0">
                                <span className="text-xs font-semibold tracking-wide ml-2">9:41</span>
                                <div className="flex items-center gap-1.5 mr-2">
                                    <Wifi className="w-3.5 h-3.5" />
                                    <Bluetooth className={`w-3.5 h-3.5 transition-colors ${bluetoothConnected ? 'text-blue-500' : 'text-slate-400'}`} />
                                    <Battery className="w-4 h-4" />
                                </div>
                            </div>

                            {/* App Content */}
                            <div className="flex-1 overflow-y-auto overflow-x-hidden p-5 pb-2 scrollbar-hide">
                                {renderScreen()}
                            </div>

                            {/* Navigation */}
                            <div className="sticky bottom-0 z-40 pb-2 bg-white border-t border-slate-100">
                                <Navigation activeScreen={activeScreen} onNavigate={setActiveScreen} />
                                <div className="h-5 bg-white w-full flex justify-center items-start pt-1">
                                    <div className="w-32 h-1 bg-slate-300 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info / Features Text */}
                <div className="text-white max-w-md mt-8 md:mt-20">
                    <div className="mb-8">
                        <span className="bg-white/10 text-cyan-200 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-sm border border-white/20">The Companion App</span>
                        <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">Sync Your Life. <br/>Hydrate Smart.</h1>
                        <p className="mt-4 text-lg text-blue-100/80 leading-relaxed">
                            Interact with the app to see the bottle respond in real-time. Track hydration, manage music, and earn rewards effortlessly.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                                <span className="text-2xl">⚡</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-xl">Real-time Sync</h3>
                                <p className="text-sm text-blue-100/70 mt-1">Changes on the app instantly reflect on your smart bottle's LED display.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                                <span className="text-2xl">🎵</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-xl">Music Control</h3>
                                <p className="text-sm text-blue-100/70 mt-1">Control your workout playlist directly from the bottle or the app.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Technical Specs Section */}
        <div className="mt-24 bg-white/10 backdrop-blur-md rounded-3xl p-8 lg:p-12 border border-white/20 text-white shadow-2xl">
             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-cyan-300 font-semibold mb-2 uppercase text-sm tracking-wider">Capacity</h3>
                    <p className="text-3xl font-bold">750ml</p>
                    <p className="text-sm text-white/60">BPA-Free Tritan™</p>
                </div>
                <div>
                    <h3 className="text-cyan-300 font-semibold mb-2 uppercase text-sm tracking-wider">Battery</h3>
                    <p className="text-3xl font-bold">10 Days</p>
                    <p className="text-sm text-white/60">USB-C Fast Charging</p>
                </div>
                <div>
                    <h3 className="text-cyan-300 font-semibold mb-2 uppercase text-sm tracking-wider">Connectivity</h3>
                    <p className="text-3xl font-bold">BT 5.0</p>
                    <p className="text-sm text-white/60">iOS & Android</p>
                </div>
                 <div>
                    <h3 className="text-cyan-300 font-semibold mb-2 uppercase text-sm tracking-wider">Durability</h3>
                    <p className="text-3xl font-bold">IPX7</p>
                    <p className="text-sm text-white/60">Water Resistant</p>
                </div>
             </div>
        </div>

        <footer className="mt-16 text-center text-blue-200/50 text-sm pb-8">
            <p>© 2024 HydroSmart Inc. Designed for Fardhan.</p>
        </footer>

      </main>

      <style>{`
        .rotate-y-2 { transform: rotateY(5deg); }
        .rotate-x-2 { transform: rotateX(5deg); }
        .perspective-1000 { perspective: 1000px; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
