import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DisciplineTracker = ({ disciplineData }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const getSanctionIcon = (type) => {
    const icons = {
      'yellow': 'Square',
      'two-minute': 'Clock',
      'red': 'Square',
      'blue': 'Square'
    };
    return icons?.[type] || 'AlertTriangle';
  };

  const getSanctionColor = (type) => {
    const colors = {
      'yellow': 'text-warning',
      'two-minute': 'text-warning',
      'red': 'text-destructive',
      'blue': 'text-primary'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            Discipline Tracker
          </h3>
          <div className="flex items-center gap-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <span className="text-xs text-muted-foreground">
              {disciplineData?.activeSuspensions} Active
            </span>
          </div>
        </div>

        {/* Active Suspensions */}
        {disciplineData?.activeSuspensions > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Active Suspensions</h4>
            {disciplineData?.suspensions?.map((suspension) => (
              <div
                key={suspension?.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20"
              >
                <Image
                  src={suspension?.playerAvatar}
                  alt={suspension?.playerAvatarAlt}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      #{suspension?.playerNumber}
                    </span>
                    <span className="text-sm text-foreground truncate">
                      {suspension?.playerName}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {suspension?.teamCode}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Clock" size={16} className="text-warning" />
                  <span className="text-lg font-bold text-warning data-text">
                    {formatTime(suspension?.remainingTime)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* All Sanctions */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">All Sanctions</h4>
          <div className="space-y-2 max-h-[300px] overflow-y-auto scrollbar-custom">
            {disciplineData?.allSanctions?.map((sanction) => (
              <div
                key={sanction?.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  sanction?.team === 'A' ? 'bg-primary/20' : 'bg-secondary/20'
                }`}>
                  <Icon
                    name={getSanctionIcon(sanction?.type)}
                    size={16}
                    className={getSanctionColor(sanction?.type)}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      #{sanction?.playerNumber}
                    </span>
                    <span className="text-sm text-foreground truncate">
                      {sanction?.playerName}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {sanction?.reason}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs font-medium text-foreground data-text">
                    {formatTime(sanction?.timestamp)}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    sanction?.team === 'A' ?'bg-primary text-primary-foreground' :'bg-secondary text-secondary-foreground'
                  }`}>
                    {sanction?.teamCode}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">Team {disciplineData?.teamACode}</div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Icon name="Square" size={14} className="text-warning" />
                <span className="text-sm font-semibold text-foreground data-text">
                  {disciplineData?.teamAStats?.yellow}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Clock" size={14} className="text-warning" />
                <span className="text-sm font-semibold text-foreground data-text">
                  {disciplineData?.teamAStats?.twoMinute}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Square" size={14} className="text-destructive" />
                <span className="text-sm font-semibold text-foreground data-text">
                  {disciplineData?.teamAStats?.red}
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">Team {disciplineData?.teamBCode}</div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Icon name="Square" size={14} className="text-warning" />
                <span className="text-sm font-semibold text-foreground data-text">
                  {disciplineData?.teamBStats?.yellow}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Clock" size={14} className="text-warning" />
                <span className="text-sm font-semibold text-foreground data-text">
                  {disciplineData?.teamBStats?.twoMinute}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Square" size={14} className="text-destructive" />
                <span className="text-sm font-semibold text-foreground data-text">
                  {disciplineData?.teamBStats?.red}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisciplineTracker;