import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const UpcomingFixturesPanel = ({ fixtures }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h3 className="text-lg md:text-xl font-semibold text-foreground">Upcoming Fixtures</h3>
        <Icon name="Calendar" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-3 md:space-y-4">
        {fixtures?.map((fixture) => (
          <div
            key={fixture?.id}
            className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 p-3 md:p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground min-w-0 md:min-w-[140px]">
              <Icon name="Clock" size={14} className="flex-shrink-0" />
              <span className="truncate">{fixture?.dateTime}</span>
            </div>

            <div className="flex items-center justify-between flex-1 gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Image
                  src={fixture?.teamAFlag}
                  alt={fixture?.teamAFlagAlt}
                  className="w-6 h-6 md:w-8 md:h-8 rounded object-cover flex-shrink-0"
                />
                <span className="text-sm md:text-base font-medium text-foreground truncate">
                  {fixture?.teamA}
                </span>
              </div>

              <div className="text-xs md:text-sm font-medium text-muted-foreground flex-shrink-0">
                vs
              </div>

              <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
                <span className="text-sm md:text-base font-medium text-foreground truncate">
                  {fixture?.teamB}
                </span>
                <Image
                  src={fixture?.teamBFlag}
                  alt={fixture?.teamBFlagAlt}
                  className="w-6 h-6 md:w-8 md:h-8 rounded object-cover flex-shrink-0"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground md:min-w-[120px] md:justify-end">
              <Icon name="MapPin" size={12} className="flex-shrink-0" />
              <span className="truncate">{fixture?.venue}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingFixturesPanel;