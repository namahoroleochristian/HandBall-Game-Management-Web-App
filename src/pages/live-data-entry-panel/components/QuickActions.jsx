import React from 'react';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onAction, matchStatus }) => {
  const actions = [
    { id: 'start-period', label: 'Start Period', icon: 'Play', variant: 'success', show: matchStatus === 'not-started' || matchStatus === 'halftime' },
    { id: 'pause-match', label: 'Pause Match', icon: 'Pause', variant: 'warning', show: matchStatus === 'live' },
    { id: 'resume-match', label: 'Resume Match', icon: 'Play', variant: 'success', show: matchStatus === 'paused' },
    { id: 'end-period', label: 'End Period', icon: 'Square', variant: 'destructive', show: matchStatus === 'live' },
    { id: 'substitution', label: 'Quick Sub', icon: 'Repeat', variant: 'primary', show: true },
    { id: 'timeout', label: 'Timeout', icon: 'Clock', variant: 'secondary', show: true },
    { id: 'injury', label: 'Injury Stop', icon: 'Heart', variant: 'warning', show: true },
    { id: 'review', label: 'Review Event', icon: 'Eye', variant: 'outline', show: true }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm p-4 md:p-6">
      <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
        {actions?.filter(action => action?.show)?.map((action) => (
          <Button
            key={action?.id}
            variant={action?.variant}
            size="default"
            iconName={action?.icon}
            iconPosition="left"
            onClick={() => onAction(action?.id)}
            fullWidth
          >
            {action?.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;