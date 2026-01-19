import React from 'react';
import Icon from '../../../components/AppIcon';

const RealTimeStatsPanel = ({ statsData }) => {
  const StatBar = ({ label, teamA, teamB, maxValue }) => {
    const percentageA = (teamA / maxValue) * 100;
    const percentageB = (teamB / maxValue) * 100;

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs md:text-sm">
          <span className="font-semibold text-foreground data-text">{teamA}</span>
          <span className="text-muted-foreground">{label}</span>
          <span className="font-semibold text-foreground data-text">{teamB}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${percentageA}%` }}
            />
          </div>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden flex justify-end">
            <div
              className="h-full bg-secondary transition-all duration-500"
              style={{ width: `${percentageB}%` }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            Live Statistics
          </h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-muted-foreground">Updating</span>
          </div>
        </div>

        {/* Stats Bars */}
        <div className="space-y-4 md:space-y-5">
          <StatBar
            label="Goals"
            teamA={statsData?.goals?.teamA}
            teamB={statsData?.goals?.teamB}
            maxValue={Math.max(statsData?.goals?.teamA, statsData?.goals?.teamB) + 5}
          />
          <StatBar
            label="Shots on Target"
            teamA={statsData?.shotsOnTarget?.teamA}
            teamB={statsData?.shotsOnTarget?.teamB}
            maxValue={Math.max(statsData?.shotsOnTarget?.teamA, statsData?.shotsOnTarget?.teamB) + 10}
          />
          <StatBar
            label="Shooting Efficiency"
            teamA={statsData?.efficiency?.teamA}
            teamB={statsData?.efficiency?.teamB}
            maxValue={100}
          />
          <StatBar
            label="Goalkeeper Saves"
            teamA={statsData?.saves?.teamA}
            teamB={statsData?.saves?.teamB}
            maxValue={Math.max(statsData?.saves?.teamA, statsData?.saves?.teamB) + 5}
          />
          <StatBar
            label="Turnovers"
            teamA={statsData?.turnovers?.teamA}
            teamB={statsData?.turnovers?.teamB}
            maxValue={Math.max(statsData?.turnovers?.teamA, statsData?.turnovers?.teamB) + 5}
          />
          <StatBar
            label="Fast Breaks"
            teamA={statsData?.fastBreaks?.teamA}
            teamB={statsData?.fastBreaks?.teamB}
            maxValue={Math.max(statsData?.fastBreaks?.teamA, statsData?.fastBreaks?.teamB) + 5}
          />
        </div>

        {/* Possession Indicator */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs md:text-sm text-muted-foreground">Possession</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground data-text min-w-[40px]">
              {statsData?.possession?.teamA}%
            </span>
            <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500"
                style={{ width: `${statsData?.possession?.teamA}%` }}
              />
            </div>
            <span className="text-sm font-semibold text-foreground data-text min-w-[40px] text-right">
              {statsData?.possession?.teamB}%
            </span>
          </div>
        </div>

        {/* Momentum Indicator */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs md:text-sm text-muted-foreground">Match Momentum</span>
            <Icon name="TrendingUp" size={16} className="text-success" />
          </div>
          <div className="relative h-12 bg-muted rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-1 h-full bg-border" />
            </div>
            <div
              className={`absolute top-0 bottom-0 w-2 rounded-full transition-all duration-700 ${
                statsData?.momentum > 0 ? 'bg-primary' : 'bg-secondary'
              }`}
              style={{
                left: `${50 + statsData?.momentum}%`,
                transform: 'translateX(-50%)'
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-primary font-medium">
              {statsData?.teamACode}
            </span>
            <span className="text-xs text-secondary font-medium">
              {statsData?.teamBCode}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeStatsPanel;