import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const LiveMatchStatusBar = ({ liveMatches = [] }) => {
  const navigate = useNavigate();

  if (liveMatches?.length === 0) {
    return null;
  }

  const handleMatchClick = (matchId) => {
    navigate(`/live-match-dashboard?matchId=${matchId}`);
  };

  return (
    <div className="live-match-status-bar">
      <div className="live-match-status-content">
        <div className="live-match-indicator">
          <div className="live-match-pulse" />
          <span className="live-match-count">
            {liveMatches?.length} {liveMatches?.length === 1 ? 'Match' : 'Matches'} Live
          </span>
        </div>

        <div className="live-match-scores">
          {liveMatches?.slice(0, 3)?.map((match) => (
            <button
              key={match?.id}
              onClick={() => handleMatchClick(match?.id)}
              className="live-match-score-item hover:opacity-80 transition-opacity duration-250"
            >
              <span>{match?.teamA}</span>
              <span className="font-bold">{match?.scoreA}</span>
              <span>-</span>
              <span className="font-bold">{match?.scoreB}</span>
              <span>{match?.teamB}</span>
            </button>
          ))}
          {liveMatches?.length > 3 && (
            <button
              onClick={() => navigate('/live-match-dashboard')}
              className="flex items-center gap-1 text-sm hover:opacity-80 transition-opacity duration-250"
            >
              <span>+{liveMatches?.length - 3} more</span>
              <Icon name="ChevronRight" size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveMatchStatusBar;