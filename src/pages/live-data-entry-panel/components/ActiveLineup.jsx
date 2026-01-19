import React from 'react';
import Icon from '../../../components/AppIcon';

const ActiveLineup = ({ teamName, players, suspendedPlayers }) => {
  const getPositionColor = (position) => {
    const colors = {
      'GK': 'bg-secondary/20 text-secondary',
      'LW': 'bg-primary/20 text-primary',
      'RW': 'bg-primary/20 text-primary',
      'LB': 'bg-accent/20 text-accent',
      'CB': 'bg-accent/20 text-accent',
      'RB': 'bg-accent/20 text-accent',
      'P': 'bg-success/20 text-success'
    };
    return colors?.[position] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground">{teamName}</h3>
        <div className="flex items-center gap-2">
          <Icon name="Users" size={18} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {players?.filter(p => p?.onCourt)?.length}/7 on court
          </span>
        </div>
      </div>
      <div className="space-y-2">
        {players?.map((player) => (
          <div
            key={player?.id}
            className={`flex items-center justify-between p-3 rounded-lg transition-smooth ${
              player?.onCourt ? 'bg-primary/10 border border-primary/30' : 'bg-muted/50'
            } ${suspendedPlayers?.includes(player?.id) ? 'opacity-50' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm md:text-base font-bold data-text">
                {player?.number}
              </div>
              <div>
                <div className="text-sm md:text-base font-medium text-foreground">
                  {player?.name}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded ${getPositionColor(player?.position)}`}>
                    {player?.position}
                  </span>
                  {suspendedPlayers?.includes(player?.id) && (
                    <span className="text-xs px-2 py-0.5 rounded bg-destructive/20 text-destructive flex items-center gap-1">
                      <Icon name="Clock" size={12} />
                      Suspended
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {player?.onCourt && (
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              )}
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Goals</div>
                <div className="text-sm md:text-base font-semibold text-foreground data-text">
                  {player?.goals}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveLineup;