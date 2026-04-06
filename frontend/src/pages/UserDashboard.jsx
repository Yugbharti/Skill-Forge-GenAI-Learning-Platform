import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Rocket, Clock, Target, Plus } from 'lucide-react';

function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    const fetchRoadmaps = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/roadmap/user/${user._id}`);
        setRoadmaps(data);
      } catch (error) {
        console.error("Failed to fetch roadmaps", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmaps();
  }, [user, navigate]);

  const calculateProgress = (roadmap) => {
    if (!roadmap.weeks || roadmap.weeks.length === 0) return 0;
    
    let totalTasks = 0;
    let completedTasks = 0;

    roadmap.weeks.forEach(week => {
      totalTasks++;
      if (week.completed) completedTasks++;
    });

    return Math.round((completedTasks / totalTasks) * 100);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full pt-20">
        <div className="text-4xl text-accent-primary animate-pulse flex items-center gap-4">
          <Rocket className="w-12 h-12" />
          <span>Loading Dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex justify-between items-end mb-10 border-b-4 border-stone-800 dark:border-stone-400 pb-4">
        <div>
          <h1 className="text-5xl font-bold flex items-center gap-4">
            <Rocket className="w-10 h-10 text-accent-primary" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-primary to-accent-secondary">
              {user.username}'s Dashboard
            </span>
          </h1>
          <p className="text-2xl mt-2 text-stone-600 dark:text-stone-400">Track your progress and conquer your goals.</p>
        </div>
        <Link 
          to="/create"
          className="flex items-center gap-2 px-6 py-3 bg-accent-primary text-black font-bold text-2xl border-4 border-black hover:-translate-y-1 hover:shadow-lg transition-all rounded shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,0.3)]"
        >
          <Plus className="w-6 h-6" /> Create New
        </Link>
      </div>

      {roadmaps.length === 0 ? (
        <div className="text-center py-20 bg-stone-100 dark:bg-stone-800 border-4 border-stone-800 dark:border-stone-400 rounded-xl rounded-xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] dark:shadow-[8px_8px_0_0_rgba(255,255,255,0.3)]">
          <Rocket className="w-24 h-24 text-stone-400 mx-auto mb-6 opacity-50" />
          <h2 className="text-4xl mb-4 text-stone-800 dark:text-stone-200">No Roadmaps Yet</h2>
          <p className="text-2xl text-stone-600 dark:text-stone-400 mb-8 max-w-lg mx-auto">
            You haven't generated any learning roadmaps. Ready to start your adventure?
          </p>
          <Link 
            to="/create"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent-secondary text-black font-bold text-3xl border-4 border-black hover:-translate-y-1 hover:shadow-lg transition-all rounded shadow-[6px_6px_0_0_rgba(0,0,0,1)]"
          >
            <Rocket className="w-8 h-8" /> Start Journey
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roadmaps.map(roadmap => {
            const progress = calculateProgress(roadmap);
            const isCompleted = progress === 100;

            return (
              <div 
                key={roadmap._id}
                className="bg-stone-100 dark:bg-stone-800 border-4 border-stone-800 dark:border-stone-400 p-6 rounded-xl flex flex-col transition-all hover:-translate-y-2 hover:shadow-xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] dark:shadow-[8px_8px_0_0_rgba(255,255,255,0.2)]"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-bold text-stone-800 dark:text-stone-100 leading-tight">
                    {roadmap.title}
                  </h3>
                  {isCompleted && (
                    <span className="bg-green-400 text-black px-2 py-1 text-sm font-bold border-2 border-black rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)] animate-bounce">
                      DONE!
                    </span>
                  )}
                </div>

                <div className="space-y-3 mb-6 flex-grow text-xl text-stone-700 dark:text-stone-300">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-accent-primary" />
                    <span>Level: {roadmap.currentLevel}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent-secondary" />
                    <span>{roadmap.timeline} / {roadmap.dailyHours} hrs/day</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between mb-2 text-lg">
                    <span className="font-bold">Progress</span>
                    <span className="font-bold">{progress}%</span>
                  </div>
                  <div className="w-full bg-stone-300 dark:bg-stone-700 rounded-full h-4 border-2 border-stone-800 dark:border-stone-500 overflow-hidden mb-6">
                    <div 
                      className={`h-full border-r-2 border-stone-800 dark:border-stone-500 transition-all duration-1000 ${
                        isCompleted ? 'bg-green-400' : 'bg-gradient-to-r from-accent-primary to-accent-secondary'
                      }`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  <button
                    onClick={() => navigate(`/roadmap/${roadmap._id}`)}
                    className="w-full px-4 py-3 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-100 font-bold text-xl border-4 border-stone-800 dark:border-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors text-center rounded shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,0.3)]"
                  >
                    {isCompleted ? 'Review Journey' : 'Continue Journey'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
