import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TopScorersPanel = ({ scorers }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h3 className="text-lg md:text-xl font-semibold text-foreground">Top Scorers</h3>
        <Icon name="Award" size={20} className="text-accent" />
      </div>
      <div className="space-y-3 md:space-y-4">
        {scorers?.map((scorer, index) => (
          <div
            key={scorer?.id}
            className="flex items-center gap-3 md:gap-4 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary text-primary-foreground text-sm md:text-base font-bold data-text flex-shrink-0">
              {index + 1}
            </div>

            <Image
              src={scorer?.photo}
              alt={scorer?.photoAlt}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <div className="text-sm md:text-base font-semibold text-foreground truncate">
                {scorer?.name}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Image
                  src={scorer?.teamFlag}
                  alt={scorer?.teamFlagAlt}
                  className="w-4 h-4 rounded object-cover flex-shrink-0"
                />
                <span className="truncate">{scorer?.team}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Icon name="Target" size={16} className="text-success" />
              <span className="text-lg md:text-xl font-bold text-foreground data-text">
                {scorer?.goals}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopScorersPanel;