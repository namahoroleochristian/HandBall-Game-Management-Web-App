import React from 'react';
import Icon from '../../../components/AppIcon';

const AdvancedMetricsPanel = ({ metrics }) => {
  const metricItems = [
    { 
      key: 'possessionEfficiency', 
      label: 'Possession Efficiency', 
      icon: 'Target',
      color: 'var(--color-primary)',
      suffix: '%'
    },
    { 
      key: 'fastBreakSuccess', 
      label: 'Fast Break Success', 
      icon: 'Zap',
      color: 'var(--color-accent)',
      suffix: '%'
    },
    { 
      key: 'powerPlayPerformance', 
      label: 'Power Play Performance', 
      icon: 'TrendingUp',
      color: 'var(--color-success)',
      suffix: '%'
    },
    { 
      key: 'defensivePressure', 
      label: 'Defensive Pressure', 
      icon: 'Shield',
      color: 'var(--color-secondary)',
      suffix: '/min'
    }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">Advanced Metrics</h3>
          <Icon name="Activity" size={20} className="text-primary" />
        </div>
      </div>
      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {metricItems?.map((item) => (
          <div key={item?.key} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name={item?.icon} size={18} color={item?.color} />
                <span className="text-sm text-muted-foreground">{item?.label}</span>
              </div>
              <span className="text-xl md:text-2xl font-bold text-foreground data-text">
                {metrics?.[item?.key]}{item?.suffix}
              </span>
            </div>
            
            <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                style={{ 
                  width: `${item?.suffix === '%' ? metrics?.[item?.key] : Math.min(metrics?.[item?.key] * 10, 100)}%`,
                  backgroundColor: item?.color
                }}
              />
            </div>
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Tournament Avg: {metrics?.[`${item?.key}Avg`]}{item?.suffix}</span>
              <span className={metrics?.[item?.key] > metrics?.[`${item?.key}Avg`] ? 'text-success' : 'text-error'}>
                {metrics?.[item?.key] > metrics?.[`${item?.key}Avg`] ? '+' : ''}
                {(metrics?.[item?.key] - metrics?.[`${item?.key}Avg`])?.toFixed(1)}{item?.suffix}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvancedMetricsPanel;