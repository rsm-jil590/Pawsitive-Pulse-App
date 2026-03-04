import React from 'react';
import { motion } from 'motion/react';

interface ActivityRingsProps {
  activity: number; // 0-100
  exercise: number; // 0-100
  rest: number; // 0-100
  size?: number;
}

export const ActivityRings: React.FC<ActivityRingsProps> = ({ 
  activity, 
  exercise, 
  rest, 
  size = 160 
}) => {
  const strokeWidth = 12;
  const gap = 4;
  const center = size / 2;
  
  const rings = [
    { label: 'Movement', value: activity, color: '#10B981', radius: (size / 2) - strokeWidth },
    { label: 'Exercise', value: exercise, color: '#F59E0B', radius: (size / 2) - strokeWidth * 2 - gap },
    { label: 'Play', value: rest, color: '#3B82F6', radius: (size / 2) - strokeWidth * 3 - gap * 2 },
  ];

  return (
    <div className="flex items-center gap-6">
      <div className="ring-container relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
          {rings.map((ring, i) => {
            const circumference = 2 * Math.PI * ring.radius;
            const offset = circumference - (ring.value / 100) * circumference;
            
            return (
              <React.Fragment key={i}>
                {/* Background Ring */}
                <circle
                  cx={center}
                  cy={center}
                  r={ring.radius}
                  stroke={ring.color}
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  className="opacity-10"
                />
                {/* Progress Ring */}
                <motion.circle
                  cx={center}
                  cy={center}
                  r={ring.radius}
                  stroke={ring.color}
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
                  strokeLinecap="round"
                />
              </React.Fragment>
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold font-display text-zinc-900">Max</span>
          <span className="text-xs text-zinc-400">Active</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {rings.map((ring, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ring.color }} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              {ring.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
