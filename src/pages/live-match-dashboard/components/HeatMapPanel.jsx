import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const HeatMapPanel = ({ heatMapData }) => {
  const [selectedTeam, setSelectedTeam] = useState('A');
  const [selectedMetric, setSelectedMetric] = useState('goals');

  const metrics = [
    { value: 'goals', label: 'Goals', icon: 'Target' },
    { value: 'shots', label: 'Shots', icon: 'Circle' },
    { value: 'saves', label: 'Saves', icon: 'Shield' }
  ];

  const getIntensityColor = (value, max) => {
    const intensity = (value / max) * 100;
    if (intensity >= 75) return 'bg-destructive';
    if (intensity >= 50) return 'bg-warning';
    if (intensity >= 25) return 'bg-accent';
    return 'bg-muted';
  };

  const currentData = heatMapData?.[selectedTeam]?.[selectedMetric];
  const maxValue = Math.max(...currentData?.zones?.map(z => z?.value));

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            Court Heat Map
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedTeam('A')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-smooth ${
                selectedTeam === 'A' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {heatMapData?.A?.code}
            </button>
            <button
              onClick={() => setSelectedTeam('B')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-smooth ${
                selectedTeam === 'B' ?'bg-secondary text-secondary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {heatMapData?.B?.code}
            </button>
          </div>
        </div>

        {/* Metric Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {metrics?.map((metric) => (
            <button
              key={metric?.value}
              onClick={() => setSelectedMetric(metric?.value)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
                selectedMetric === metric?.value
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={metric?.icon} size={14} />
              {metric?.label}
            </button>
          ))}
        </div>

        {/* Court Visualization */}
        <div className="relative aspect-[3/2] bg-muted rounded-lg overflow-hidden">
          {/* Court Lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200">
            {/* Center Line */}
            <line x1="150" y1="0" x2="150" y2="200" stroke="var(--color-border)" strokeWidth="2" />
            {/* Goal Areas */}
            <circle cx="30" cy="100" r="60" fill="none" stroke="var(--color-border)" strokeWidth="2" />
            <circle cx="270" cy="100" r="60" fill="none" stroke="var(--color-border)" strokeWidth="2" />
            {/* 6m Lines */}
            <path d="M 0 40 Q 30 100 0 160" fill="none" stroke="var(--color-border)" strokeWidth="2" />
            <path d="M 300 40 Q 270 100 300 160" fill="none" stroke="var(--color-border)" strokeWidth="2" />
          </svg>

          {/* Heat Zones */}
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1 p-2">
            {currentData?.zones?.map((zone, index) => (
              <div
                key={index}
                className={`${getIntensityColor(zone?.value, maxValue)} rounded transition-all duration-300 hover:scale-105 cursor-pointer relative group`}
                style={{ opacity: zone?.value > 0 ? 0.7 : 0.1 }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold text-white data-text">
                    {zone?.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-xs text-muted-foreground">Intensity</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Low</span>
            <div className="flex gap-1">
              <div className="w-6 h-3 bg-muted rounded" />
              <div className="w-6 h-3 bg-accent rounded" />
              <div className="w-6 h-3 bg-warning rounded" />
              <div className="w-6 h-3 bg-destructive rounded" />
            </div>
            <span className="text-xs text-muted-foreground">High</span>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-muted">
            <div className="text-xl md:text-2xl font-bold text-foreground data-text">
              {currentData?.totalActions}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Total Actions</div>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <div className="text-xl md:text-2xl font-bold text-foreground data-text">
              {currentData?.hotZone}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Hot Zone</div>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <div className="text-xl md:text-2xl font-bold text-foreground data-text">
              {currentData?.efficiency}%
            </div>
            <div className="text-xs text-muted-foreground mt-1">Efficiency</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMapPanel;