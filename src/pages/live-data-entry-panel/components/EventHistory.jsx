import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventHistory = ({ events, onUndo, onRedo, canUndo, canRedo }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const getEventIcon = (type) => {
    const icons = {
      'goal': 'Target',
      'shot': 'Crosshair',
      'turnover': 'RefreshCw',
      'fault': 'AlertTriangle',
      'defensive': 'Shield',
      'foul': 'AlertCircle',
      'sanction': 'Square',
      'goalkeeper': 'Shield',
      'action': 'Activity'
    };
    return icons?.[type] || 'Circle';
  };

  const getEventColor = (type) => {
    const colors = {
      'goal': 'text-success',
      'shot': 'text-primary',
      'turnover': 'text-warning',
      'fault': 'text-warning',
      'defensive': 'text-secondary',
      'foul': 'text-destructive',
      'sanction': 'text-destructive',
      'goalkeeper': 'text-secondary',
      'action': 'text-accent'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Event History</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Undo"
            onClick={onUndo}
            disabled={!canUndo}
          >
            Undo
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Redo"
            onClick={onRedo}
            disabled={!canRedo}
          >
            Redo
          </Button>
        </div>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-custom">
        {events?.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Clock" size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No events recorded yet</p>
          </div>
        ) : (
          events?.map((event, index) => (
            <div
              key={event?.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-smooth"
            >
              <div className={`${getEventColor(event?.type)}`}>
                <Icon name={getEventIcon(event?.type)} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{event?.label}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-primary/20 text-primary">
                    {event?.team}
                  </span>
                </div>
                {event?.player && (
                  <div className="text-xs text-muted-foreground">
                    #{event?.player?.number} {event?.player?.name}
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-foreground data-text">
                  {formatTime(event?.timestamp)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {event?.period}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EventHistory;