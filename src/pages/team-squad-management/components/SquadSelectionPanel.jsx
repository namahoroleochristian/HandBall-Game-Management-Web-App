import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const SquadSelectionPanel = ({ players, onSaveSquad }) => {
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [startingSeven, setStartingSeven] = useState([]);
  const [goalkeeper, setGoalkeeper] = useState(null);

  const handlePlayerToggle = (playerId) => {
    setSelectedPlayers(prev => 
      prev?.includes(playerId) 
        ? prev?.filter(id => id !== playerId)
        : [...prev, playerId]
    );
  };

  const handleStartingSevenToggle = (playerId) => {
    if (!selectedPlayers?.includes(playerId)) return;
    
    setStartingSeven(prev => 
      prev?.includes(playerId)
        ? prev?.filter(id => id !== playerId)
        : prev?.length < 7 ? [...prev, playerId] : prev
    );
  };

  const handleGoalkeeperSelect = (playerId) => {
    const player = players?.find(p => p?.id === playerId);
    if (player && player?.position === 'Goalkeeper') {
      setGoalkeeper(playerId);
      if (!selectedPlayers?.includes(playerId)) {
        setSelectedPlayers(prev => [...prev, playerId]);
      }
      if (!startingSeven?.includes(playerId)) {
        setStartingSeven(prev => [...prev, playerId]);
      }
    }
  };

  const handleSave = () => {
    if (selectedPlayers?.length < 14) {
      alert('Minimum 14 players required for match squad');
      return;
    }
    if (startingSeven?.length !== 7) {
      alert('Exactly 7 players required for starting lineup');
      return;
    }
    if (!goalkeeper) {
      alert('Goalkeeper must be selected');
      return;
    }

    onSaveSquad({
      selectedPlayers,
      startingSeven,
      goalkeeper
    });
  };

  const goalkeepers = players?.filter(p => p?.position === 'Goalkeeper');

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">Match Squad Selection</h2>
        <div className="flex items-center gap-3 text-sm md:text-base">
          <span className="text-muted-foreground">
            Selected: <span className="font-bold text-foreground">{selectedPlayers?.length}</span>/16
          </span>
          <span className="text-muted-foreground">
            Starting: <span className="font-bold text-foreground">{startingSeven?.length}</span>/7
          </span>
        </div>
      </div>
      <div className="mb-4 md:mb-6 p-4 bg-muted rounded-lg">
        <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">
          Select Goalkeeper
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {goalkeepers?.map((gk) => (
            <button
              key={gk?.id}
              onClick={() => handleGoalkeeperSelect(gk?.id)}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-smooth ${
                goalkeeper === gk?.id
                  ? 'border-warning bg-warning/10' :'border-border hover:border-primary'
              }`}
            >
              <div className="w-12 h-12 rounded-full overflow-hidden bg-primary flex-shrink-0">
                <Image
                  src={gk?.photo}
                  alt={gk?.photoAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left min-w-0 flex-1">
                <div className="text-sm font-medium text-foreground truncate">
                  {gk?.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  #{gk?.jerseyNumber}
                </div>
              </div>
              {goalkeeper === gk?.id && (
                <Icon name="Check" size={20} className="text-warning flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {players?.map((player) => (
          <div
            key={player?.id}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-smooth ${
              selectedPlayers?.includes(player?.id)
                ? 'border-primary bg-primary/5' :'border-border'
            }`}
          >
            <Checkbox
              checked={selectedPlayers?.includes(player?.id)}
              onChange={() => handlePlayerToggle(player?.id)}
            />
            
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-primary flex-shrink-0">
              <Image
                src={player?.photo}
                alt={player?.photoAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm md:text-base font-medium text-foreground truncate">
                  {player?.name}
                </span>
                <span className="text-xs md:text-sm text-muted-foreground whitespace-nowrap">
                  #{player?.jerseyNumber}
                </span>
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {player?.position}
              </div>
            </div>

            {selectedPlayers?.includes(player?.id) && (
              <button
                onClick={() => handleStartingSevenToggle(player?.id)}
                className={`px-3 py-1 rounded-md text-xs md:text-sm font-medium transition-smooth whitespace-nowrap ${
                  startingSeven?.includes(player?.id)
                    ? 'bg-success text-success-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                disabled={!startingSeven?.includes(player?.id) && startingSeven?.length >= 7}
              >
                {startingSeven?.includes(player?.id) ? 'Starting' : 'Bench'}
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 md:mt-8">
        <Button
          variant="default"
          onClick={handleSave}
          iconName="Save"
          iconPosition="left"
          fullWidth
        >
          Save Match Squad
        </Button>
      </div>
    </div>
  );
};

export default SquadSelectionPanel;