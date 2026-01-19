import React from 'react';
import Image from '../../../components/AppImage';

const ScoreBoard = ({ teamA, teamB, scoreA, scoreB }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="grid grid-cols-3 gap-4 md:gap-6 items-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden bg-muted">
            <Image 
              src={teamA?.flag} 
              alt={teamA?.flagAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-foreground">
              {teamA?.name}
            </h3>
            <p className="text-xs text-muted-foreground">{teamA?.code}</p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary data-text">
                {scoreA}
              </div>
            </div>
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-muted-foreground">
              -
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary data-text">
                {scoreB}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden bg-muted">
            <Image 
              src={teamB?.flag} 
              alt={teamB?.flagAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-foreground">
              {teamB?.name}
            </h3>
            <p className="text-xs text-muted-foreground">{teamB?.code}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;