import React from 'react';
import Icon from '../../../components/AppIcon';

const LiveScoreboard = ({ matchData }) => {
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
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Match Status Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
            <span className="text-sm md:text-base font-medium text-foreground">LIVE</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Icon name="MapPin" size={16} />
            <span className="text-xs md:text-sm">{matchData?.venue}</span>
          </div>
        </div>

        {/* Score Display */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 lg:gap-8 items-center">
          {/* Team A */}
          <div className="flex flex-col items-center gap-2 md:gap-3">
            <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-primary flex items-center justify-center">
              <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground">
                {matchData?.teamA?.code}
              </span>
            </div>
            <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground text-center">
              {matchData?.teamA?.name}
            </h3>
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground data-text">
              {matchData?.teamA?.score}
            </div>
          </div>

          {/* Match Clock */}
          <div className="flex flex-col items-center gap-2 md:gap-3 min-w-[100px] md:min-w-[120px]">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent data-text">
              {formatTime(matchData?.clock)}
            </div>
            <div className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-muted">
              <span className="text-xs md:text-sm font-medium text-muted-foreground">
                {getPeriodLabel(matchData?.period)}
              </span>
            </div>
          </div>

          {/* Team B */}
          <div className="flex flex-col items-center gap-2 md:gap-3">
            <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground">
                {matchData?.teamB?.code}
              </span>
            </div>
            <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground text-center">
              {matchData?.teamB?.name}
            </h3>
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground data-text">
              {matchData?.teamB?.score}
            </div>
          </div>
        </div>

        {/* Match Info Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <Icon name="Users" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm text-muted-foreground">
              Referee: {matchData?.referee}
            </span>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <Icon name="Calendar" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm text-muted-foreground">
              {new Date(matchData.date)?.toLocaleDateString('en-GB')}
            </span>
          </div>
          <div className="flex items-center gap-2 justify-center md:justify-end">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm text-muted-foreground">
              Started: {matchData?.startTime}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveScoreboard;