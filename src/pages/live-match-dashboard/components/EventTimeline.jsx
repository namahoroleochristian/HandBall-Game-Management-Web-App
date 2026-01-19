import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const EventTimeline = ({ events }) => {
  const [filterType, setFilterType] = useState('all');

  const eventTypes = [
    { value: 'all', label: 'All Events', icon: 'List' },
    { value: 'goal', label: 'Goals', icon: 'Target' },
    { value: 'save', label: 'Saves', icon: 'Shield' },
    { value: 'foul', label: 'Fouls', icon: 'AlertTriangle' },
    { value: 'substitution', label: 'Subs', icon: 'RefreshCw' }
  ];

  const getEventIcon = (type) => {
    const icons = {
      'goal': 'Target',
      'save': 'Shield',
      'foul': 'AlertTriangle',
      'yellow-card': 'Square',
      'red-card': 'Square',
      'two-minute': 'Clock',
      'substitution': 'RefreshCw',
      'timeout': 'Pause',
      'penalty': 'Circle'
    };
    return icons?.[type] || 'Circle';
  };

  const getEventColor = (type) => {
    const colors = {
      'goal': 'text-success',
      'save': 'text-primary',
      'foul': 'text-warning',
      'yellow-card': 'text-warning',
      'red-card': 'text-destructive',
      'two-minute': 'text-warning',
      'substitution': 'text-accent',
      'timeout': 'text-muted-foreground',
      'penalty': 'text-accent'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const filteredEvents = filterType === 'all'
    ? events
    : events?.filter(event => event?.type === filterType);

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            Match Timeline
          </h3>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            {eventTypes?.map((type) => (
              <button
                key={type?.value}
                onClick={() => setFilterType(type?.value)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
                  filterType === type?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                <Icon name={type?.icon} size={14} />
                <span className="hidden sm:inline">{type?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-border" />
          <div className="space-y-4 max-h-[500px] md:max-h-[600px] overflow-y-auto scrollbar-custom">
            {filteredEvents?.map((event, index) => (
              <div key={event?.id} className="relative flex gap-3 md:gap-4">
                {/* Time Badge */}
                <div className="flex-shrink-0 w-12 md:w-16 text-right">
                  <span className="text-xs md:text-sm font-semibold text-foreground data-text">
                    {formatTime(event?.timestamp)}
                  </span>
                </div>

                {/* Event Icon */}
                <div className={`relative z-10 flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-card border-2 ${
                  event?.team === 'A' ? 'border-primary' : 'border-secondary'
                } flex items-center justify-center`}>
                  <Icon
                    name={getEventIcon(event?.type)}
                    size={16}
                    className={getEventColor(event?.type)}
                  />
                </div>

                {/* Event Content */}
                <div className="flex-1 pb-4 min-w-0">
                  <div className={`p-3 rounded-lg ${
                    event?.team === 'A' ? 'bg-primary/10' : 'bg-secondary/10'
                  }`}>
                    <div className="flex items-start gap-3">
                      <Image
                        src={event?.playerAvatar}
                        alt={event?.playerAvatarAlt}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm md:text-base font-semibold text-foreground">
                            #{event?.playerNumber}
                          </span>
                          <span className="text-sm md:text-base text-foreground truncate">
                            {event?.playerName}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-muted-foreground">
                          {event?.description}
                        </p>
                        {event?.zone && (
                          <div className="flex items-center gap-2 mt-2">
                            <Icon name="MapPin" size={12} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              Zone: {event?.zone}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        event?.team === 'A' ?'bg-primary text-primary-foreground' :'bg-secondary text-secondary-foreground'
                      }`}>
                        {event?.teamCode}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredEvents?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Icon name="Inbox" size={48} className="text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">
              No events found for this filter
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventTimeline;