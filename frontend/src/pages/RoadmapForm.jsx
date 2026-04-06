import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Loader2, Scroll } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const loadingMessages = [
  "Consulting the Elder Mages...",
  "Forging your skill tree...",
  "Stocking up on potions...",
  "Mapping out dangerous territories...",
  "Summoning the AI Guildmaster...",
  "Enchanting your roadmap...",
];

export default function RoadmapForm() {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    currentLevel: 'Beginner',
    targetGoal: '',
    timeline: '3 months',
    dailyHours: 2,
  });
  
  const [loading, setLoading] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    } else {
      setMessageIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData, title: `${formData.targetGoal} Roadmap` };
      if (user) {
        payload.userId = user._id;
      }
      const res = await axios.post('http://localhost:5000/api/roadmap/generate', payload);
      navigate(`/roadmap/${res.data._id}`);
    } catch (error) {
      console.error(error);
      alert('Failed to generate roadmap. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="pixel-panel p-8 md:p-12 relative">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b-4 border-gray-800">
          <Scroll className="w-10 h-10 text-mc-gold" />
          <h2 className="font-pixel text-xl uppercase mt-2 text-black dark:text-white">Quest Board</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block font-pixel text-xs text-gray-600 dark:text-gray-400 mb-3 uppercase">Target Class (Goal)</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Node.js Wizard, Data Knight"
              className="w-full pixel-input"
              value={formData.targetGoal}
              onChange={(e) => setFormData({...formData, targetGoal: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 border-4 border-gray-400 dark:border-gray-900 shadow-pixel-inset">
              <label className="block font-pixel text-xs text-gray-600 dark:text-gray-400 mb-3 uppercase">Current Level</label>
              <select 
                className="w-full pixel-input cursor-pointer"
                value={formData.currentLevel}
                onChange={(e) => setFormData({...formData, currentLevel: e.target.value})}
              >
                <option value="Beginner">Lvl 1 - Noob</option>
                <option value="Intermediate">Lvl 15 - Adept</option>
                <option value="Advanced">Lvl 40 - Expert</option>
              </select>
            </div>
            
            <div className="bg-gray-100 dark:bg-gray-800 p-4 border-4 border-gray-400 dark:border-gray-900 shadow-pixel-inset">
              <label className="block font-pixel text-xs text-gray-600 dark:text-gray-400 mb-3 uppercase">Quest Duration</label>
              <select 
                className="w-full pixel-input cursor-pointer"
                value={formData.timeline}
                onChange={(e) => setFormData({...formData, timeline: e.target.value})}
              >
                <option value="1 month">1 Month (Speedrun)</option>
                <option value="3 months">3 Months (Normal)</option>
                <option value="6 months">6 Months (Marathon)</option>
                <option value="12 months">1 Year (Epic Saga)</option>
              </select>
            </div>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-6 border-4 border-gray-400 dark:border-gray-900 shadow-pixel-inset">
            <label className="flex justify-between font-pixel text-xs text-gray-800 dark:text-gray-200 mb-6 uppercase">
              <span>Stamina (Daily Study)</span>
              <span className="text-mc-exp bg-black px-2 py-1 border-2 border-green-800">{formData.dailyHours} HP/day</span>
            </label>
            <input 
              type="range" 
              min="1" max="10" 
              className="w-full cursor-pointer h-4 bg-gray-900 appearance-none outline-none border-4 border-black box-content overflow-hidden"
              style={{ accentColor: 'var(--color-green)' }}
              value={formData.dailyHours}
              onChange={(e) => setFormData({...formData, dailyHours: parseInt(e.target.value)})}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full pixel-btn-primary py-6 text-xl flex items-center justify-center gap-3 disabled:cursor-wait"
            style={{ opacity: loading ? 0.9 : 1 }}
          >
            {loading ? (
              <div className="flex items-center gap-4 animate-pulse">
                <Loader2 className="animate-spin h-6 w-6" />
                <span className="font-pixel text-sm">{loadingMessages[messageIndex]}</span>
              </div>
            ) : (
              <span className="tracking-widest">CRAFT ROADMAP</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
