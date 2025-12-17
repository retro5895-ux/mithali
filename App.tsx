import React from 'react';
import { CountdownTimer } from './components/CountdownTimer';
import { StatsGrid } from './components/StatsGrid';
import { JoinButton } from './components/JoinButton';
import { ShieldCheck, Users, Zap } from 'lucide-react';

// Using a cricket stadium background image
const BACKGROUND_IMAGE = "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop";

// Updated Logo: Direct link to Mithali Raj image
// Using "no-referrer" policy to prevent hotlink blocking
const LOGO_URL = "https://content.api.news/v3/images/bin/38f063c35f84e7143bb3b9e273299c98"; 

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans text-white">
      {/* Background with Overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BACKGROUND_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-slate-950/90 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/80"></div>
        {/* Animated Particles/Orbs effect (CSS) */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
           <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
           <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gold-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      <main className="relative z-10 flex flex-col items-center w-full min-h-screen px-4 pt-10 pb-20">
        
        {/* Logo Section */}
        <div className="mb-6 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-gold-600 to-blue-600 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-800">
             <img 
               src={LOGO_URL} 
               alt="Mithali Pathak Logo" 
               referrerPolicy="no-referrer"
               className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
             />
          </div>
        </div>

        {/* Title Section */}
        <div className="text-center mb-4 space-y-2">
           <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none">
             <span className="block text-transparent bg-clip-text bg-gradient-to-b from-slate-100 to-slate-400 drop-shadow-lg">Mithali</span>
             <span className="block text-transparent bg-clip-text bg-gradient-to-b from-slate-100 to-slate-400 drop-shadow-lg">
               Pathak
             </span>
           </h1>
           <div className="flex items-center justify-center space-x-2 mt-4">
             <div className="h-[2px] w-12 bg-gold-500"></div>
             <p className="text-gold-400 font-bold tracking-widest uppercase text-sm md:text-base">
               #1 Cricket Prediction Channel
             </p>
             <div className="h-[2px] w-12 bg-gold-500"></div>
           </div>
        </div>

        {/* Hero Features (Small Icons) */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8 text-xs md:text-sm text-gray-400 font-medium">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <ShieldCheck size={14} className="text-green-400" />
            <span>Verified Results</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Users size={14} className="text-blue-400" />
            <span>50K+ Members</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Zap size={14} className="text-gold-400" />
            <span>Fast Updates</span>
          </div>
        </div>

        {/* Stats Section */}
        <StatsGrid />

        {/* Timer Section */}
        <div className="mt-12 w-full">
          <CountdownTimer initialSeconds={59} />
        </div>

        {/* CTA Button */}
        <div className="w-full flex justify-center pb-8">
           <JoinButton />
        </div>

        {/* Footer / Disclaimers */}
        <div className="mt-auto text-center space-y-2 max-w-lg mx-auto">
          <p className="text-slate-500 text-[10px] leading-relaxed">
            *Past performance is not indicative of future results. Please play responsibly. 
            This channel provides analysis and predictions for entertainment purposes only.
          </p>
          <div className="flex flex-col items-center justify-center space-y-1 text-slate-600 text-xs font-semibold">
            <div className="flex space-x-4">
              <span>© 2024 Mithali Pathak</span>
              <span>•</span>
              <span>Privacy Policy</span>
            </div>
            <div className="text-slate-700 text-[10px] mt-2 font-mono">
              Developer @Retro_0
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
