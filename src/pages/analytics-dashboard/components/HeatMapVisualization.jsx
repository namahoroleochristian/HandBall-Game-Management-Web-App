import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const HeatMapVisualization = ({ data, title }) => {
  const [selectedZone, setSelectedZone] = useState(null);

  const zones = [
    { id: 'left-wing', label: 'Left Wing', x: 10, y: 30, intensity: data?.leftWing },
    { id: 'left-back', label: 'Left Back', x: 30, y: 20, intensity: data?.leftBack },
    { id: 'center-back', label: 'Center Back', x: 50, y: 15, intensity: data?.centerBack },
    { id: 'right-back', label: 'Right Back', x: 70, y: 20, intensity: data?.rightBack },
    { id: 'right-wing', label: 'Right Wing', x: 90, y: 30, intensity: data?.rightWing },
    { id: 'pivot', label: 'Pivot', x: 50, y: 45, intensity: data?.pivot },
    { id: '7m-line', label: '7m Line', x: 50, y: 60, intensity: data?.sevenMeter }
  ];

  const getIntensityColor = (intensity) => {
    if (intensity >= 80) return 'rgba(220, 38, 38, 0.8)';
    if (intensity >= 60) return 'rgba(234, 88, 12, 0.7)';
    if (intensity >= 40) return 'rgba(234, 179, 8, 0.6)';
    if (intensity >= 20) return 'rgba(34, 197, 94, 0.5)';
    return 'rgba(156, 163, 175, 0.3)';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">{title}</h3>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4 md:p-6">
        <div className="relative w-full bg-muted rounded-lg overflow-hidden" style={{ paddingBottom: '60%' }}>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
            <rect x="0" y="0" width="100" height="100" fill="var(--color-muted)" />
            
            <line x1="0" y1="70" x2="100" y2="70" stroke="var(--color-border)" strokeWidth="0.5" strokeDasharray="2,2" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="var(--color-border)" strokeWidth="0.5" strokeDasharray="2,2" />
            
            <rect x="35" y="85" width="30" height="10" fill="none" stroke="var(--color-primary)" strokeWidth="1" rx="2" />
            
            {zones?.map((zone) => (
              <g key={zone?.id}>
                <circle
                  cx={zone?.x}
                  cy={zone?.y}
                  r="8"
                  fill={getIntensityColor(zone?.intensity)}
                  stroke={selectedZone === zone?.id ? 'var(--color-accent)' : 'transparent'}
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-250"
                  onClick={() => setSelectedZone(zone?.id)}
                  style={{ filter: selectedZone === zone?.id ? 'brightness(1.2)' : 'none' }}
                />
                <text
                  x={zone?.x}
                  y={zone?.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-bold pointer-events-none"
                  fill="white"
                >
                  {zone?.intensity}
                </text>
              </g>
            ))}
          </svg>
        </div>
        
        <div className="mt-4 md:mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {zones?.map((zone) => (
            <div
              key={zone?.id}
              onClick={() => setSelectedZone(zone?.id)}
              className={`p-3 rounded-lg cursor-pointer transition-all duration-250 ${
                selectedZone === zone?.id ? 'bg-accent text-accent-foreground' : 'bg-muted hover:bg-muted/80'
              }`}
            >
              <p className="text-xs font-medium truncate">{zone?.label}</p>
              <p className="text-lg md:text-xl font-bold mt-1 data-text">{zone?.intensity}%</p>
            </div>
          ))}
        </div>
        
        <div className="mt-4 md:mt-6 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs md:text-sm text-muted-foreground">Intensity:</span>
            <div className="flex items-center gap-1">
              {['Low', 'Medium', 'High', 'Very High']?.map((level, idx) => (
                <div key={level} className="flex items-center gap-1">
                  <div 
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: getIntensityColor(20 + idx * 20) }}
                  />
                  <span className="text-xs text-muted-foreground">{level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMapVisualization;