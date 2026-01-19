import React from 'react';

import Button from '../../../components/ui/Button';

const EventCaptureButtons = ({ onEventCapture, activeTeam }) => {
  const eventCategories = [
    {
      title: 'Goals',
      color: 'success',
      events: [
        { id: 'goal-assist', label: 'Goal + Assist', icon: 'Target', type: 'goal' },
        { id: 'goal-fastbreak', label: 'Fast Break', icon: 'Zap', type: 'goal' },
        { id: 'goal-7m', label: '7m Penalty', icon: 'Circle', type: 'goal' },
        { id: 'goal-wing', label: 'Wing Goal', icon: 'ArrowRight', type: 'goal' },
        { id: 'goal-backcourt', label: 'Backcourt', icon: 'ArrowUp', type: 'goal' },
        { id: 'goal-pivot', label: 'Pivot Goal', icon: 'Disc', type: 'goal' }
      ]
    },
    {
      title: 'Shots',
      color: 'primary',
      events: [
        { id: 'shot-on-target', label: 'On Target', icon: 'Crosshair', type: 'shot' },
        { id: 'shot-off-target', label: 'Off Target', icon: 'X', type: 'shot' },
        { id: 'shot-blocked', label: 'Blocked', icon: 'Shield', type: 'shot' },
        { id: 'shot-post', label: 'Hit Post', icon: 'Square', type: 'shot' }
      ]
    },
    {
      title: 'Turnovers & Fouls',
      color: 'warning',
      events: [
        { id: 'turnover', label: 'Turnover', icon: 'RefreshCw', type: 'turnover' },
        { id: 'technical-fault', label: 'Technical Fault', icon: 'AlertTriangle', type: 'fault' },
        { id: 'steal', label: 'Steal', icon: 'Hand', type: 'defensive' },
        { id: 'interception', label: 'Interception', icon: 'Filter', type: 'defensive' },
        { id: 'foul', label: 'Foul', icon: 'AlertCircle', type: 'foul' }
      ]
    },
    {
      title: 'Sanctions',
      color: 'destructive',
      events: [
        { id: 'yellow-card', label: 'Yellow Card', icon: 'Square', type: 'sanction' },
        { id: '2min-suspension', label: '2 Min Suspension', icon: 'Clock', type: 'sanction' },
        { id: 'red-card', label: 'Red Card', icon: 'Square', type: 'sanction' },
        { id: 'blue-card', label: 'Blue Card', icon: 'Square', type: 'sanction' }
      ]
    },
    {
      title: 'Goalkeeper',
      color: 'secondary',
      events: [
        { id: 'gk-save', label: 'Save', icon: 'Shield', type: 'goalkeeper' },
        { id: 'gk-conceded', label: 'Goal Conceded', icon: 'TrendingDown', type: 'goalkeeper' },
        { id: 'gk-distribution', label: 'Distribution', icon: 'Send', type: 'goalkeeper' }
      ]
    },
    {
      title: 'Match Actions',
      color: 'accent',
      events: [
        { id: 'substitution', label: 'Substitution', icon: 'Repeat', type: 'action' },
        { id: 'timeout', label: 'Team Timeout', icon: 'Pause', type: 'action' },
        { id: 'injury', label: 'Injury Stoppage', icon: 'Heart', type: 'action' },
        { id: 'penalty-throw', label: 'Penalty Throw', icon: 'Target', type: 'action' }
      ]
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {eventCategories?.map((category) => (
        <div key={category?.title} className="bg-card rounded-lg shadow-elevation-sm p-4 md:p-6">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-3 md:mb-4">
            {category?.title}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
            {category?.events?.map((event) => (
              <Button
                key={event?.id}
                variant={category?.color}
                size="lg"
                iconName={event?.icon}
                iconPosition="left"
                onClick={() => onEventCapture(event)}
                className="h-auto py-3 md:py-4"
              >
                <span className="text-xs md:text-sm font-medium">{event?.label}</span>
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventCaptureButtons;