import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = () => {
  const statusItems = [
    { 
      label: 'Live Matches', 
      value: '3', 
      icon: 'Activity', 
      status: 'active',
      color: 'text-success'
    },
    { 
      label: 'Active Users', 
      value: '47', 
      icon: 'Users', 
      status: 'normal',
      color: 'text-primary'
    },
    { 
      label: 'System Health', 
      value: '99.8%', 
      icon: 'CheckCircle2', 
      status: 'healthy',
      color: 'text-success'
    }
  ];

  return (
    <div className="mt-6 md:mt-8 p-4 md:p-5 bg-card rounded-lg border border-border shadow-elevation-sm">
      <div className="flex items-center gap-2 mb-3 md:mb-4">
        <Icon name="Server" size={18} className="text-primary" />
        <h3 className="text-sm md:text-base font-semibold text-foreground">
          System Status
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {statusItems?.map((item) => (
          <div 
            key={item?.label}
            className="flex items-center gap-3 p-3 bg-muted/30 rounded-md"
          >
            <div className={`${item?.color}`}>
              <Icon name={item?.icon} size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">
                {item?.label}
              </p>
              <p className="text-base md:text-lg font-semibold text-foreground data-text">
                {item?.value}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs md:text-sm">
          <span className="text-muted-foreground">Last updated</span>
          <span className="text-foreground font-medium">
            {new Date()?.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: false 
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;