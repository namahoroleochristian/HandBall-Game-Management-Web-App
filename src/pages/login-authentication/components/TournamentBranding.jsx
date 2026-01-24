import React from 'react';

import Icon from '../../../components/AppIcon';

const TournamentBranding = () => {
  return (
    <div className="flex flex-col items-center gap-4 mb-9 md:mb-10">
      <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28">
        <div className="absolute inset-0 bg-linear-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-elevation-md">
          <Icon name="Dribbble" size={48} color="#FFFFFF" className="md:w-14 md:h-14 lg:w-16 lg:h-16" />
        </div>
      </div>
      
      <div className="text-center space-y-2 md:space-y-2">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
          HandballTracker
        </h1>
        <p className="text-sm md:text-base  text-muted-foreground">
          27th Men's Senior Handball Africa Cup of Nations
        </p>
        {/* <div className="flex items-center justify-center gap-2 mt-2">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs md:text-sm text-muted-foreground">
            Tournament System Active
          </span>
        </div> */}
      </div>
    </div>
  );
};

export default TournamentBranding;