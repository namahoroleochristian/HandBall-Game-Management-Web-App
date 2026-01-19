import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const PlayerTableMobile = ({ players, onEdit, onDelete }) => {
  const positionColors = {
    'Goalkeeper': 'bg-warning text-warning-foreground',
    'Left Wing': 'bg-primary text-primary-foreground',
    'Right Wing': 'bg-primary text-primary-foreground',
    'Left Back': 'bg-secondary text-secondary-foreground',
    'Right Back': 'bg-secondary text-secondary-foreground',
    'Center Back': 'bg-accent text-accent-foreground',
    'Pivot': 'bg-success text-success-foreground'
  };

  return (
    <div className="space-y-3 md:space-y-4">
      {players?.map((player) => (
        <div key={player?.id} className="bg-card rounded-lg shadow-elevation-sm p-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-primary flex-shrink-0">
              <Image
                src={player?.photo}
                alt={player?.photoAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold text-foreground truncate mb-1">
                {player?.name}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-foreground data-text">
                  #{player?.jerseyNumber}
                </span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${positionColors?.[player?.position] || 'bg-muted text-foreground'}`}>
                  {player?.position}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="bg-muted rounded-lg p-2">
              <div className="text-xs text-muted-foreground mb-1">Age</div>
              <div className="text-sm font-semibold text-foreground data-text">
                {player?.age}
              </div>
            </div>
            <div className="bg-muted rounded-lg p-2">
              <div className="text-xs text-muted-foreground mb-1">Height</div>
              <div className="text-sm font-semibold text-foreground data-text">
                {player?.height} cm
              </div>
            </div>
            <div className="bg-muted rounded-lg p-2">
              <div className="text-xs text-muted-foreground mb-1">Hand</div>
              <div className="text-sm font-semibold text-foreground">
                {player?.dominantHand}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(player)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-smooth text-sm"
            >
              <Icon name="Edit" size={16} />
              Edit
            </button>
            <button
              onClick={() => onDelete(player?.id)}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-destructive text-destructive-foreground hover:opacity-90 transition-smooth text-sm"
            >
              <Icon name="Trash2" size={16} />
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlayerTableMobile;