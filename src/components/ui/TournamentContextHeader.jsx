import React from 'react';
import Icon from '../AppIcon';

const TournamentContextHeader = ({ 
  tournamentName = 'African Handball Championship 2026',
  tournamentStage = 'Group Stage - Round 2',
  tournamentLogo = null
}) => {
  return (
    <div className="tournament-context-header">
      <div className="tournament-logo">
        {tournamentLogo ? (
          <img src={tournamentLogo} alt="Tournament logo" className="w-full h-full object-cover rounded-md" />
        ) : (
          <Icon name="Trophy" size={20} color="#FFFFFF" />
        )}
      </div>
      <div className="tournament-info">
        <div className="tournament-name">{tournamentName}</div>
        <div className="tournament-stage">{tournamentStage}</div>
      </div>
    </div>
  );
};

export default TournamentContextHeader;