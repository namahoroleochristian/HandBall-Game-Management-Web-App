import React from 'react';
import Icon from '../../../components/AppIcon';

const MatchHeader = ({ matchData, currentPeriod, matchClock }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const getPeriodLabel = (period) => {
    const labels = {
      'first-half': '1st Half',
      'second-half': '2nd Half',
      'extra-time-1': 'Extra Time 1',
      'extra-time-2': 'Extra Time 2',
      'penalties': 'Penalties'
    };
    return labels?.[period] || period;
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg bg-primary flex items-center justify-center">
            <Icon name="Activity" size={24} color="#FFFFFF" className="md:w-8 md:h-8" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground">
              Live Data Entry
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              Match #{matchData?.matchNumber} • {matchData?.venue}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="text-center">
            <div className="text-xs md:text-sm text-muted-foreground mb-1">Period</div>
            <div className="text-sm md:text-base font-semibold text-foreground">
              {getPeriodLabel(currentPeriod)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs md:text-sm text-muted-foreground mb-1">Match Clock</div>
            <div className="text-xl md:text-2xl lg:text-3xl font-bold text-accent data-text">
              {formatTime(matchClock)}
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 md:px-4 py-2 bg-destructive/10 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-destructive">LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchHeader;