import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PlayerSelector = ({ isOpen, onClose, onPlayerSelect, players, team }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const filteredPlayers = players?.filter(player =>
    player?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    player?.number?.toString()?.includes(searchQuery)
  );

  const handlePlayerClick = (player) => {
    setSelectedPlayer(player);
  };

  const handleConfirm = () => {
    if (selectedPlayer) {
      onPlayerSelect(selectedPlayer);
      setSelectedPlayer(null);
      setSearchQuery('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-elevation-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            Select Player - {team}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <Input
          type="search"
          placeholder="Search by name or number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="mb-4"
        />

        <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-custom mb-4">
          {filteredPlayers?.map((player) => (
            <button
              key={player?.id}
              onClick={() => handlePlayerClick(player)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                selectedPlayer?.id === player?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 hover:bg-muted text-foreground'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold data-text ${
                selectedPlayer?.id === player?.id
                  ? 'bg-primary-foreground text-primary'
                  : 'bg-primary text-primary-foreground'
              }`}>
                {player?.number}
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium">{player?.name}</div>
                <div className={`text-xs ${
                  selectedPlayer?.id === player?.id
                    ? 'text-primary-foreground/80'
                    : 'text-muted-foreground'
                }`}>
                  {player?.position} • {player?.onCourt ? 'On Court' : 'Bench'}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            fullWidth
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirm}
            disabled={!selectedPlayer}
            fullWidth
          >
            Confirm Player
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PlayerSelector;