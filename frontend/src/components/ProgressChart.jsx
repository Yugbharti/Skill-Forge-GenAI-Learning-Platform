import React from 'react';

export default function ProgressChart({ progressData }) {
  const percentage = Math.round((progressData.completed / progressData.total) * 100) || 0;
  
  // To make it look blocky, we will calculate how many "chunks" out of 10 to highlight
  const totalBlocks = 10;
  const filledBlocks = Math.round((progressData.completed / progressData.total) * totalBlocks) || 0;

  return (
    <div className="w-full flex items-center gap-4">
      <span className="font-pixel text-xs uppercase text-mc-gold min-w-[3rem]">EXP</span>
      <div className="flex-1 bg-gray-200 dark:bg-gray-900 border-4 border-gray-600 dark:border-black p-1 shadow-pixel-inset flex gap-1 h-8">
        {Array.from({ length: totalBlocks }).map((_, i) => (
          <div 
            key={i} 
            className={`flex-1 h-full ${i < filledBlocks ? 'bg-mc-exp outline outline-1 outline-black/20' : 'bg-transparent'} transition-colors duration-500`}
          ></div>
        ))}
      </div>
      <span className="font-pixel text-xs text-gray-900 dark:text-white min-w-[3rem] text-right">{percentage}%</span>
    </div>
  );
}
