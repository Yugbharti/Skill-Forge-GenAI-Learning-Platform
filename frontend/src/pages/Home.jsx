import React from 'react';
import { Link } from 'react-router-dom';
import { Sword, Map, Settings, PlaySquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-12">
      <div className="pixel-panel inline-flex items-center gap-2 px-6 py-2 border-dashed border-gray-500 animate-pulse">
        <span className="font-pixel text-xs text-mc-exp mt-1">PRESS START TO LEARN</span>
      </div>
      
      <h1 className="font-pixel text-5xl md:text-6xl uppercase tracking-tighter leading-snug drop-shadow-md">
        PathPilot <br/> <span className="text-mc-exp">Adventure</span>
      </h1>
      
      <p className="max-w-2xl text-2xl text-gray-700 dark:text-gray-400 leading-relaxed font-vt323 border-l-4 border-mc-gold pl-6 text-left mx-auto">
        "It's dangerous to go alone! Take this AI."<br/><br/>
        Enter your desired skill level and timeframe, and our AI guildmaster will forge a step-by-step questline just for you.
      </p>
      
      <Link 
        to="/create" 
        className="pixel-btn-primary px-10 py-5 text-xl flex items-center gap-3 shadow-xl"
      >
        <PlaySquare className="w-6 h-6" />
        START JOURNEY
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl w-full">
        <FeatureCard 
          icon={<Map className="w-8 h-8 text-mc-dirt" />}
          title="MAP GENERATOR"
          description="A structured, week-by-week realm map showing exactly where to travel next."
        />
        <FeatureCard 
          icon={<Sword className="w-8 h-8 text-mc-stone" />}
          title="COMBAT TASKS"
          description="Slay programming challenges and complete specific projects to level up."
        />
        <FeatureCard 
          icon={<Settings className="w-8 h-8 text-mc-gold" />}
          title="MAGIC LOOT"
          description="Auto-generated links to the best YouTube tutorials and documentation."
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="pixel-panel p-6 flex flex-col items-start text-left hover:-translate-y-2 transition-transform cursor-crosshair">
      <div className="p-3 bg-gray-200 dark:bg-gray-800 border-2 border-gray-900 mb-4">{icon}</div>
      <h3 className="font-pixel text-sm uppercase mb-3 text-black dark:text-white">{title}</h3>
      <p className="text-xl text-gray-700 dark:text-gray-400">{description}</p>
    </div>
  );
}
