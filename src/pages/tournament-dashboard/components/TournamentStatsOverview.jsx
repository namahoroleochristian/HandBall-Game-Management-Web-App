import React from 'react';
import Icon from '../../../components/AppIcon';

const TournamentStatsOverview = ({ stats }) => {
  const statCards = [
    {
      label: 'Total Matches',
      value: stats?.totalMatches,
      icon: 'Activity',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Live Matches',
      value: stats?.liveMatches,
      icon: 'Radio',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10'
    },
    {
      label: 'Total Goals',
      value: stats?.totalGoals,
      icon: 'Target',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Avg Goals/Match',
      value: stats?.avgGoalsPerMatch,
      icon: 'TrendingUp',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {statCards?.map((stat, index) => (
        <div
          key={index}
          className="bg-card rounded-lg shadow-elevation-sm p-4 md:p-6 hover:shadow-elevation-md transition-smooth"
        >
          <div className="flex items-start justify-between mb-3 md:mb-4">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
          </div>
          <div className="text-2xl md:text-3xl font-bold text-foreground data-text mb-1">
            {stat?.value}
          </div>
          <div className="text-xs md:text-sm text-muted-foreground">
            {stat?.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TournamentStatsOverview;