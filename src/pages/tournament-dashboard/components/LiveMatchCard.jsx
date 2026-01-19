import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LiveMatchCard = ({ match }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'bg-destructive text-destructive-foreground';
      case 'halftime':
        return 'bg-warning text-warning-foreground';
      case 'upcoming':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatTime = (minutes) => {
    const mins = Math.floor(minutes);
    const secs = Math.floor((minutes - mins) * 60);
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6 hover:shadow-elevation-lg transition-smooth">
      <div className="flex items-center justify-between mb-4">
        <div className={`px-3 py-1 rounded-md text-xs font-medium ${getStatusColor(match?.status)}`}>
          {match?.status === 'live' && <span className="inline-block w-2 h-2 bg-current rounded-full animate-pulse mr-2" />}
          {match?.statusLabel}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="MapPin" size={14} />
          <span>{match?.venue}</span>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <Image
              src={match?.teamAFlag}
              alt={match?.teamAFlagAlt}
              className="w-10 h-10 md:w-12 md:h-12 rounded-md object-cover"
            />
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold text-foreground">{match?.teamA}</h3>
              <p className="text-xs text-muted-foreground">{match?.teamACode}</p>
            </div>
          </div>
          <div className="text-2xl md:text-3xl font-bold text-foreground data-text px-4">
            {match?.scoreA}
          </div>
        </div>

        <div className="flex items-center justify-center py-2">
          <div className="text-sm font-medium text-muted-foreground">
            {match?.status === 'live' && (
              <span className="data-text">{formatTime(match?.matchClock)}</span>
            )}
            {match?.status === 'halftime' && <span>Half Time</span>}
            {match?.status === 'upcoming' && <span>{match?.scheduledTime}</span>}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <Image
              src={match?.teamBFlag}
              alt={match?.teamBFlagAlt}
              className="w-10 h-10 md:w-12 md:h-12 rounded-md object-cover"
            />
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold text-foreground">{match?.teamB}</h3>
              <p className="text-xs text-muted-foreground">{match?.teamBCode}</p>
            </div>
          </div>
          <div className="text-2xl md:text-3xl font-bold text-foreground data-text px-4">
            {match?.scoreB}
          </div>
        </div>
      </div>
      {match?.status === 'live' && match?.lastEvent && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Activity" size={14} />
            <span className="line-clamp-1">{match?.lastEvent}</span>
          </div>
        </div>
      )}
      <div className="mt-4 flex gap-2">
        {match?.status === 'live' && (
          <button
            onClick={() => navigate('/live-match-dashboard', { state: { matchId: match?.id } })}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-smooth"
          >
            <Icon name="Eye" size={16} className="inline-block mr-2" />
            Watch Live
          </button>
        )}
        <button
          onClick={() => navigate('/analytics-dashboard', { state: { matchId: match?.id } })}
          className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-smooth"
        >
          <Icon name="BarChart3" size={16} className="inline-block mr-2" />
          Stats
        </button>
      </div>
    </div>
  );
};

export default LiveMatchCard;