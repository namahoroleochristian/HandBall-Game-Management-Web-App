import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ title, value, change, changeType, icon, iconColor, description }) => {
  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-sm hover:shadow-elevation-md transition-smooth">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${iconColor}20` }}
          >
            <Icon name={icon} size={20} color={iconColor} />
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground mt-1">{value}</p>
          </div>
        </div>
      </div>
      
      {change && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
          <Icon name={getChangeIcon()} size={16} className={getChangeColor()} />
          <span className={`text-xs md:text-sm font-medium ${getChangeColor()}`}>
            {change}
          </span>
          {description && (
            <span className="text-xs text-muted-foreground ml-auto">{description}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default MetricCard;