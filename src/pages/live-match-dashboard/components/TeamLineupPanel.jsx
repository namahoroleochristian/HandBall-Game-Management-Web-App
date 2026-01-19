import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TeamLineupPanel = ({ teamData, teamSide }) => {
  const [activeTab, setActiveTab] = useState('court');

  const getPositionIcon = (position) => {
    const icons = {
      'GK': 'Shield',
      'LW': 'ArrowLeftCircle',
      'RW': 'ArrowRightCircle',
      'LB': 'ArrowLeft',
      'RB': 'ArrowRight',
      'CB': 'Circle',
      'P': 'Target'
    };
    return icons?.[position] || 'User';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${teamSide === 'A' ? 'bg-primary' : 'bg-secondary'} flex items-center justify-center`}>
              <span className="text-lg md:text-xl font-bold text-white">
                {teamData?.code}
              </span>
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground">
                {teamData?.name}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                {teamData?.coach}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border overflow-x-auto">
          <button
            onClick={() => setActiveTab('court')}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
              activeTab === 'court' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            On Court
          </button>
          <button
            onClick={() => setActiveTab('bench')}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
              activeTab === 'bench' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Bench
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
              activeTab === 'stats' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Stats
          </button>
        </div>

        {/* Content */}
        <div className="space-y-3">
          {activeTab === 'court' && (
            <div className="grid grid-cols-1 gap-2">
              {teamData?.onCourt?.map((player) => (
                <div
                  key={player?.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
                >
                  <div className="relative">
                    <Image
                      src={player?.avatar}
                      alt={player?.avatarAlt}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                    />
                    {player?.isGoalkeeper && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                        <Icon name="Shield" size={12} color="#000000" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm md:text-base font-semibold text-foreground">
                        #{player?.number}
                      </span>
                      <span className="text-sm md:text-base text-foreground truncate">
                        {player?.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Icon name={getPositionIcon(player?.position)} size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {player?.position}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-lg md:text-xl font-bold text-foreground data-text">
                      {player?.goals}
                    </span>
                    <span className="text-xs text-muted-foreground">goals</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'bench' && (
            <div className="grid grid-cols-1 gap-2">
              {teamData?.bench?.map((player) => (
                <div
                  key={player?.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <Image
                    src={player?.avatar}
                    alt={player?.avatarAlt}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm md:text-base font-semibold text-foreground">
                        #{player?.number}
                      </span>
                      <span className="text-sm md:text-base text-foreground truncate">
                        {player?.name}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {player?.position}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-muted">
                  <div className="text-2xl md:text-3xl font-bold text-foreground data-text">
                    {teamData?.stats?.totalGoals}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Total Goals</div>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <div className="text-2xl md:text-3xl font-bold text-foreground data-text">
                    {teamData?.stats?.shootingEfficiency}%
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Efficiency</div>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <div className="text-2xl md:text-3xl font-bold text-foreground data-text">
                    {teamData?.stats?.saves}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">GK Saves</div>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <div className="text-2xl md:text-3xl font-bold text-foreground data-text">
                    {teamData?.stats?.turnovers}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Turnovers</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamLineupPanel;