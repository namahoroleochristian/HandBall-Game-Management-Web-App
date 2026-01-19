import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourtZoneSelector = ({ isOpen, onClose, onZoneSelect, eventType }) => {
  const [selectedZone, setSelectedZone] = useState(null);

  const zones = [
    { id: 'lw', label: 'LW', position: 'top-4 left-4' },
    { id: 'lb', label: 'LB', position: 'top-1/3 left-8' },
    { id: 'cb', label: 'CB', position: 'top-1/3 left-1/2 -translate-x-1/2' },
    { id: 'rb', label: 'RB', position: 'top-1/3 right-8' },
    { id: 'rw', label: 'RW', position: 'top-4 right-4' },
    { id: 'p', label: 'P', position: 'top-2/3 left-1/2 -translate-x-1/2' },
    { id: '7m', label: '7m', position: 'bottom-8 left-1/2 -translate-x-1/2' }
  ];

  const handleZoneClick = (zone) => {
    setSelectedZone(zone?.id);
  };

  const handleConfirm = () => {
    if (selectedZone) {
      onZoneSelect(selectedZone);
      setSelectedZone(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-elevation-xl w-full max-w-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">
            Select Court Zone
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] bg-success/10 rounded-lg border-2 border-success mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-success/30" />
          </div>
          
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 md:w-40 md:h-20 border-4 border-success/30 rounded-t-full" />

          {zones?.map((zone) => (
            <button
              key={zone?.id}
              onClick={() => handleZoneClick(zone)}
              className={`absolute ${zone?.position} w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-sm md:text-base font-bold transition-all ${
                selectedZone === zone?.id
                  ? 'bg-primary text-primary-foreground scale-110 shadow-elevation-md'
                  : 'bg-card text-foreground hover:bg-primary/20 border-2 border-border'
              }`}
            >
              {zone?.label}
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
            disabled={!selectedZone}
            fullWidth
          >
            Confirm Zone
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourtZoneSelector;