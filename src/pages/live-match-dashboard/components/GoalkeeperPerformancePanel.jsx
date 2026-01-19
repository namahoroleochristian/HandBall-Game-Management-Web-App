import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const GoalkeeperPerformancePanel = ({ goalkeeperData }) => {
  const calculateSavePercentage = (saves, shotsAgainst) => {
    if (shotsAgainst === 0) return 0;
    return Math.round((saves / shotsAgainst) * 100);
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            Goalkeeper Performance
          </h3>
          <Icon name="Shield" size={20} className="text-primary" />
        </div>

        {/* Goalkeepers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {goalkeeperData?.map((gk) => {
            const savePercentage = calculateSavePercentage(gk?.saves, gk?.shotsAgainst);
            
            return (
              <div
                key={gk?.id}
                className={`p-4 rounded-lg border-2 ${
                  gk?.team === 'A' ?'border-primary/30 bg-primary/5' :'border-secondary/30 bg-secondary/5'
                }`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="relative">
                    <Image
                      src={gk?.avatar}
                      alt={gk?.avatarAlt}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center ${
                      gk?.team === 'A' ? 'bg-primary' : 'bg-secondary'
                    }`}>
                      <Icon name="Shield" size={16} color="#FFFFFF" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base md:text-lg font-semibold text-foreground">
                        #{gk?.number}
                      </span>
                      <span className="text-base md:text-lg text-foreground truncate">
                        {gk?.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        gk?.team === 'A' ?'bg-primary text-primary-foreground' :'bg-secondary text-secondary-foreground'
                      }`}>
                        {gk?.teamCode}
                      </span>
                      {gk?.isActive && (
                        <span className="flex items-center gap-1 text-xs text-success">
                          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                          Active
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {/* Save Percentage Circle */}
                <div className="flex items-center justify-center mb-4">
                  <div className="relative w-32 h-32 md:w-40 md:h-40">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke="var(--color-muted)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke={gk?.team === 'A' ? 'var(--color-primary)' : 'var(--color-secondary)'}
                        strokeWidth="8"
                        strokeDasharray={`${savePercentage * 2.83} 283`}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl md:text-4xl font-bold text-foreground data-text">
                        {savePercentage}%
                      </span>
                      <span className="text-xs text-muted-foreground">Save Rate</span>
                    </div>
                  </div>
                </div>
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 md:gap-3">
                  <div className="p-2 md:p-3 rounded-lg bg-muted text-center">
                    <div className="text-xl md:text-2xl font-bold text-foreground data-text">
                      {gk?.saves}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Saves</div>
                  </div>
                  <div className="p-2 md:p-3 rounded-lg bg-muted text-center">
                    <div className="text-xl md:text-2xl font-bold text-foreground data-text">
                      {gk?.goalsAgainst}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Goals</div>
                  </div>
                  <div className="p-2 md:p-3 rounded-lg bg-muted text-center">
                    <div className="text-xl md:text-2xl font-bold text-foreground data-text">
                      {gk?.shotsAgainst}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Shots</div>
                  </div>
                </div>
                {/* Additional Stats */}
                <div className="grid grid-cols-2 gap-2 md:gap-3 mt-3">
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                    <Icon name="Target" size={14} className="text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-muted-foreground">7m Saves</div>
                      <div className="text-sm font-semibold text-foreground data-text">
                        {gk?.penaltySaves}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                    <Icon name="Zap" size={14} className="text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-muted-foreground">Fast Break</div>
                      <div className="text-sm font-semibold text-foreground data-text">
                        {gk?.fastBreakSaves}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GoalkeeperPerformancePanel;