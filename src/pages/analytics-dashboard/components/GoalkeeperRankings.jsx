import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const GoalkeeperRankings = ({ goalkeepers, onGoalkeeperClick }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-sm overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">Top Goalkeepers</h3>
          <Icon name="Shield" size={20} className="text-primary" />
        </div>
      </div>
      <div className="p-4 md:p-6 space-y-3 md:space-y-4">
        {goalkeepers?.map((gk, index) => (
          <div
            key={gk?.id}
            onClick={() => onGoalkeeperClick(gk?.id)}
            className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg hover:bg-muted transition-colors duration-250 cursor-pointer"
          >
            <div className="flex-shrink-0">
              {index < 3 ? (
                <Icon 
                  name="Award" 
                  size={24} 
                  color={index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32'} 
                />
              ) : (
                <span className="text-base font-bold text-muted-foreground w-6 text-center">
                  {index + 1}
                </span>
              )}
            </div>
            
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0">
              <Image 
                src={gk?.avatar} 
                alt={gk?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm md:text-base font-semibold text-foreground truncate">
                {gk?.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">{gk?.team}</p>
            </div>
            
            <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Saves</p>
                <p className="text-base md:text-lg font-bold text-primary data-text">{gk?.saves}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Save %</p>
                <p className="text-base md:text-lg font-bold text-success data-text">{gk?.savePercentage}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalkeeperRankings;