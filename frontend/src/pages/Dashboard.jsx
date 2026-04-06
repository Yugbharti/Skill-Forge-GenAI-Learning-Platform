import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Check, Shield, Sword, ExternalLink, Trophy, Skull } from 'lucide-react';
import ProgressChart from '../components/ProgressChart';

export default function Dashboard() {
  const { id } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/roadmap/${id}`);
        setRoadmap(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, [id]);

  const toggleWeekCompletion = async (weekNumber, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      await axios.put(`http://localhost:5000/api/roadmap/progress/${id}/week/${weekNumber}`, {
        completed: newStatus
      });
      setRoadmap(prev => ({
        ...prev,
        weeks: prev.weeks.map(w => w.weekNumber === weekNumber ? { ...w, completed: newStatus } : w)
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const toggleSubtask = async (activeWeek, subtaskName) => {
    if (!activeWeek) return;

    const currentSubtasks = activeWeek.completedSubtasks || [];
    let newSubtasks = [...currentSubtasks];

    if (newSubtasks.includes(subtaskName)) {
      newSubtasks = newSubtasks.filter(s => s !== subtaskName);
    } else {
      newSubtasks.push(subtaskName);
    }

    try {
      await axios.put(`http://localhost:5000/api/roadmap/progress/${id}/week/${activeWeek.weekNumber}`, {
        completedSubtasks: newSubtasks
      });

      setRoadmap(prev => ({
        ...prev,
        weeks: prev.weeks.map(w => w.weekNumber === activeWeek.weekNumber ? { ...w, completedSubtasks: newSubtasks } : w)
      }));

      const totalTasks = (activeWeek.topics?.length || 0) + (activeWeek.practice?.length || 0);
      if (newSubtasks.length === totalTasks && totalTasks > 0) {
        if (!activeWeek.completed) {
          toggleWeekCompletion(activeWeek.weekNumber, false);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="pixel-panel p-8 text-center animate-pulse">
        <span className="font-pixel text-mc-gold text-sm animate-bounce block">Loading Map...</span>
      </div>
    </div>
  );

  if (!roadmap) return <div className="text-center mt-20 text-red-500 font-pixel text-xl uppercase">Error 404: Map Not Found</div>;

  const completedWeeksCount = roadmap.weeks.filter(w => w.completed).length;
  const activeWeek = roadmap.weeks.find(w => !w.completed);
  const progressData = {
    completed: completedWeeksCount, 
    remaining: roadmap.weeks.length - completedWeeksCount,
    total: roadmap.weeks.length
  };

  const isFullyComplete = completedWeeksCount === roadmap.weeks.length;

  return (
    <div className="max-w-7xl mx-auto py-8 lg:py-12 grid grid-cols-1 xl:grid-cols-3 gap-10">
      
      {/* Player Stats Side Panel */}
      <div className="xl:col-span-1 space-y-8">
        <div className="pixel-panel p-6 bg-gray-100 dark:bg-gray-800 border-4 border-gray-900 relative outline outline-2 outline-offset-2 outline-black">
          <div className="absolute top-0 left-0 w-2 h-2 bg-black -translate-x-full -translate-y-full"></div>
          <div className="absolute top-0 right-0 w-2 h-2 bg-black translate-x-full -translate-y-full"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-black -translate-x-full translate-y-full"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-black translate-x-full translate-y-full"></div>

          <div className="flex items-center gap-3 border-b-4 border-gray-900 pb-4 mb-4">
            <Trophy className="w-8 h-8 text-mc-gold" />
            <h2 className="text-xl font-pixel uppercase tracking-tight text-black dark:text-white leading-tight">
              {roadmap.targetGoal}
            </h2>
          </div>
          
          <div className="space-y-4 font-vt323 text-xl text-gray-800 dark:text-gray-300">
            <div className="flex justify-between border-b-2 border-dashed border-gray-400 dark:border-gray-600 pb-2">
              <span className="uppercase font-bold">Class LVL:</span>
              <span className="text-mc-green uppercase">{roadmap.currentLevel}</span>
            </div>
            <div className="flex justify-between border-b-2 border-dashed border-gray-400 dark:border-gray-600 pb-2">
              <span className="uppercase font-bold">Time Limit:</span>
              <span className="text-blue-500 dark:text-blue-400 uppercase">{roadmap.timeline}</span>
            </div>
            <div className="flex justify-between border-b-2 border-dashed border-gray-400 dark:border-gray-600 pb-2">
              <span className="uppercase font-bold">Stamina/Day:</span>
              <span className="text-red-500 uppercase">{roadmap.dailyHours} HP</span>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t-4 border-gray-900">
            <h3 className="font-pixel text-xs text-black dark:text-white mb-4 uppercase">Overall Progress</h3>
            <ProgressChart progressData={progressData} />
            {isFullyComplete && (
              <div className="mt-4 text-center text-mc-gold font-pixel text-sm animate-pulse">
                QUEST COMPLETE!
              </div>
            )}
          </div>
        </div>

        {/* ACTIVE QUEST PANEL */}
        {activeWeek && (
          <div className="pixel-panel p-6 bg-gray-50 dark:bg-[#1a1c29] border-4 border-gray-900 shadow-pixel-dark transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between border-b-4 border-gray-900 pb-3 mb-4">
              <h3 className="font-pixel text-sm text-mc-exp uppercase flex items-center gap-2">
                <Sword className="w-5 h-5" /> Active Quest
              </h3>
              <span className="font-pixel text-[10px] text-gray-500 uppercase">Stage {activeWeek.weekNumber}</span>
            </div>
            
            <div className="space-y-3">
              {activeWeek.topics?.map((topic, i) => {
                 const isChecked = activeWeek.completedSubtasks?.includes(topic);
                 return (
                   <label key={`t-${i}`} className="flex items-start gap-3 cursor-pointer group">
                     <input 
                       type="checkbox" 
                       className="hidden" 
                       checked={isChecked || false} 
                       onChange={() => toggleSubtask(activeWeek, topic)} 
                     />
                     <div className={`w-5 h-5 mt-1 shrink-0 border-2 border-gray-900 flex items-center justify-center transition-colors ${isChecked ? 'bg-mc-exp' : 'bg-white dark:bg-gray-700 group-hover:bg-gray-200 dark:group-hover:bg-gray-600'}`}>
                       {isChecked && <Check className="w-4 h-4 text-black" strokeWidth={4} />}
                     </div>
                     <span className={`font-vt323 text-xl leading-tight select-none pt-0.5 ${isChecked ? 'line-through text-gray-400 dark:text-gray-600' : 'text-gray-900 dark:text-white'}`}>
                       [Skill] {topic}
                     </span>
                   </label>
                 )
              })}

              {activeWeek.practice?.map((prac, i) => {
                 const isChecked = activeWeek.completedSubtasks?.includes(prac);
                 return (
                   <label key={`p-${i}`} className="flex items-start gap-3 cursor-pointer group">
                     <input 
                       type="checkbox" 
                       className="hidden" 
                       checked={isChecked || false} 
                       onChange={() => toggleSubtask(activeWeek, prac)} 
                     />
                     <div className={`w-5 h-5 mt-1 shrink-0 border-2 border-gray-900 flex items-center justify-center transition-colors ${isChecked ? 'bg-red-500' : 'bg-white dark:bg-gray-700 group-hover:bg-gray-200 dark:group-hover:bg-gray-600'}`}>
                       {isChecked && <Check className="w-4 h-4 text-white" strokeWidth={4} />}
                     </div>
                     <span className={`font-vt323 text-xl leading-tight select-none pt-0.5 ${isChecked ? 'line-through text-gray-400 dark:text-gray-600' : 'text-gray-900 dark:text-white'}`}>
                       [Drill] {prac}
                     </span>
                   </label>
                 )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Quest Timeline */}
      <div className="xl:col-span-2">
        <h3 className="text-2xl font-pixel text-black dark:text-white mb-8 border-b-4 border-gray-900 pb-4 inline-block">Quest Stages</h3>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-6 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-2 before:bg-gray-800 before:border-l-2 before:border-gray-600 dark:before:border-gray-700">
          {roadmap.weeks.map((week, idx) => {
             const isDone = week.completed;
             return (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                
                <button 
                  onClick={() => toggleWeekCompletion(week.weekNumber, isDone)}
                  className={`flex items-center justify-center w-14 h-14 border-4 border-black z-10 shrink-0 shadow-pixel-dark transition-transform hover:scale-110 active:scale-95 cursor-pointer md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2
                    ${isDone ? 'bg-mc-exp text-black' : 'bg-gray-300 dark:bg-mc-obsidian text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800'}`}
                  title="Toggle Quest Completion"
                >
                  {isDone ? <Check strokeWidth={4} className="w-8 h-8" /> : <span className="font-pixel text-lg">{week.weekNumber}</span>}
                </button>

                <div className={`w-[calc(100%-4.5rem)] md:w-[calc(50%-3rem)] pixel-panel p-6 cursor-default transition-all duration-300
                    ${isDone ? 'opacity-70 grayscale-[30%] dark:bg-[#151a1e] border-gray-600' : 'hover:-translate-y-1 hover:border-mc-gold'}`}>
                  
                  <div className="flex justify-between items-start mb-4 border-b-4 border-gray-800 pb-3">
                    <h4 className={`font-pixel text-sm uppercase ${isDone ? 'text-gray-500' : 'text-mc-gold'}`}>Stage {week.weekNumber}</h4>
                    <button 
                      onClick={() => toggleWeekCompletion(week.weekNumber, isDone)} 
                      className={`font-pixel text-[10px] px-2 py-1 border-2 border-black uppercase active:translate-y-px ${isDone ? 'bg-red-500 text-white' : 'bg-mc-gold text-black'}`}
                    >
                      {isDone ? 'UNDO' : 'COMPLETE'}
                    </button>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <h5 className="font-pixel text-xs text-blue-600 dark:text-blue-400 uppercase mb-2 flex items-center gap-2">
                        <Shield className="w-4 h-4" /> Skills to Learn
                      </h5>
                      <div className="flex flex-wrap gap-2">
                         {week.topics?.map((t, i) => (
                           <span key={i} className="font-vt323 text-lg bg-gray-200 dark:bg-gray-800 border-2 border-gray-900 border-dashed text-black dark:text-white px-2 py-0.5">
                             {t}
                           </span>
                         ))}
                      </div>
                    </div>

                    {week.practice && week.practice.length > 0 && (
                    <div>
                      <h5 className="font-pixel text-xs text-red-600 dark:text-red-400 uppercase mb-2 flex items-center gap-2">
                        <Sword className="w-4 h-4" /> Combat Drills
                      </h5>
                      <ul className="space-y-2 font-vt323 text-xl text-gray-800 dark:text-gray-300 ml-1">
                        {week.practice.map((p, i) => (
                          <li key={i} className="flex items-start gap-2 leading-tight">
                            <Skull className="w-4 h-4 mt-1 shrink-0 text-gray-400" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    )}

                    {week.project && (
                      <div className="p-3 bg-purple-900/10 border-l-4 border-purple-500 mt-2">
                        <h5 className="font-pixel text-xs text-purple-600 dark:text-purple-400 uppercase mb-2">Boss Project</h5>
                        <p className="font-vt323 text-xl text-gray-900 dark:text-gray-200 leading-tight">{week.project}</p>
                      </div>
                    )}

                    <div className="pt-4 border-t-4 border-gray-800 space-y-3">
                      <h5 className="font-pixel text-xs text-yellow-500 uppercase flex items-center gap-2">
                        Magic Loot (Resources)
                      </h5>
                      
                      {week.websites && week.websites.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          <span className="font-pixel text-[10px] text-gray-500 mt-1 uppercase">Web:</span>
                          {week.websites.map((web, i) => (
                            <a 
                              key={i} 
                              href={`https://www.google.com/search?q=${encodeURIComponent(web + ' tutorial ' + (week.topics[0] || ''))}`} 
                              target="_blank" rel="noopener noreferrer"
                              className="font-vt323 text-lg bg-green-900/30 hover:bg-green-800/50 text-green-400 px-2 border-b-2 border-green-600 transition-colors"
                            >
                              {web}
                            </a>
                          ))}
                        </div>
                      )}
                      
                      {week.youtubeChannels && week.youtubeChannels.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          <span className="font-pixel text-[10px] text-gray-500 mt-1 uppercase">Vid:</span>
                          {week.youtubeChannels.map((yt, i) => (
                            <a 
                              key={i} 
                              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(yt + ' tutorial ' + (week.topics[0] || ''))}`} 
                              target="_blank" rel="noopener noreferrer"
                              className="font-vt323 text-lg bg-red-900/30 hover:bg-red-800/50 text-red-400 px-2 border-b-2 border-red-600 flex items-center gap-1 transition-colors"
                            >
                              {yt} <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      )}

                      {!(week.websites?.length) && !(week.youtubeChannels?.length) && (
                        <p className="font-vt323 text-lg text-gray-500 italic">No loot dropped for this stage.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
             );
          })}
        </div>
      </div>
    </div>
  );
}
