import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const PlayerTableRow = ({ player, onEdit, onDelete, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPlayer, setEditedPlayer] = useState(player);

  const handleSave = () => {
    onSave(editedPlayer);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedPlayer(player);
    setIsEditing(false);
  };

  const positionColors = {
    'Goalkeeper': 'bg-warning text-warning-foreground',
    'Left Wing': 'bg-primary text-primary-foreground',
    'Right Wing': 'bg-primary text-primary-foreground',
    'Left Back': 'bg-secondary text-secondary-foreground',
    'Right Back': 'bg-secondary text-secondary-foreground',
    'Center Back': 'bg-accent text-accent-foreground',
    'Pivot': 'bg-success text-success-foreground'
  };

  if (isEditing) {
    return (
      <tr className="border-b border-border bg-muted/50">
        <td className="p-3 md:p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-primary flex-shrink-0">
              <Image
                src={player?.photo}
                alt={player?.photoAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <Input
              type="text"
              value={editedPlayer?.name}
              onChange={(e) => setEditedPlayer({ ...editedPlayer, name: e?.target?.value })}
              className="min-w-0"
            />
          </div>
        </td>
        <td className="p-3 md:p-4">
          <Input
            type="number"
            value={editedPlayer?.jerseyNumber}
            onChange={(e) => setEditedPlayer({ ...editedPlayer, jerseyNumber: e?.target?.value })}
            min="1"
            max="99"
          />
        </td>
        <td className="p-3 md:p-4">
          <Input
            type="text"
            value={editedPlayer?.position}
            onChange={(e) => setEditedPlayer({ ...editedPlayer, position: e?.target?.value })}
          />
        </td>
        <td className="p-3 md:p-4">
          <Input
            type="number"
            value={editedPlayer?.age}
            onChange={(e) => setEditedPlayer({ ...editedPlayer, age: e?.target?.value })}
          />
        </td>
        <td className="p-3 md:p-4">
          <Input
            type="number"
            value={editedPlayer?.height}
            onChange={(e) => setEditedPlayer({ ...editedPlayer, height: e?.target?.value })}
          />
        </td>
        <td className="p-3 md:p-4">
          <Input
            type="text"
            value={editedPlayer?.dominantHand}
            onChange={(e) => setEditedPlayer({ ...editedPlayer, dominantHand: e?.target?.value })}
          />
        </td>
        <td className="p-3 md:p-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="p-2 rounded-md bg-success text-success-foreground hover:opacity-90 transition-smooth"
              aria-label="Save changes"
            >
              <Icon name="Check" size={18} />
            </button>
            <button
              onClick={handleCancel}
              className="p-2 rounded-md bg-muted text-foreground hover:bg-muted/80 transition-smooth"
              aria-label="Cancel editing"
            >
              <Icon name="X" size={18} />
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-border hover:bg-muted/50 transition-smooth">
      <td className="p-3 md:p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-primary flex-shrink-0">
            <Image
              src={player?.photo}
              alt={player?.photoAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="text-sm md:text-base font-medium text-foreground truncate">
              {player?.name}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">
              ID: {player?.id}
            </div>
          </div>
        </div>
      </td>
      <td className="p-3 md:p-4">
        <div className="text-lg md:text-xl font-bold text-foreground data-text">
          #{player?.jerseyNumber}
        </div>
      </td>
      <td className="p-3 md:p-4">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs md:text-sm font-medium ${positionColors?.[player?.position] || 'bg-muted text-foreground'}`}>
          {player?.position}
        </span>
      </td>
      <td className="p-3 md:p-4">
        <div className="text-sm md:text-base text-foreground data-text">
          {player?.age}
        </div>
      </td>
      <td className="p-3 md:p-4">
        <div className="text-sm md:text-base text-foreground data-text">
          {player?.height} cm
        </div>
      </td>
      <td className="p-3 md:p-4">
        <div className="text-sm md:text-base text-foreground">
          {player?.dominantHand}
        </div>
      </td>
      <td className="p-3 md:p-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-smooth"
            aria-label="Edit player"
          >
            <Icon name="Edit" size={18} />
          </button>
          <button
            onClick={() => onDelete(player?.id)}
            className="p-2 rounded-md bg-destructive text-destructive-foreground hover:opacity-90 transition-smooth"
            aria-label="Delete player"
          >
            <Icon name="Trash2" size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default PlayerTableRow;