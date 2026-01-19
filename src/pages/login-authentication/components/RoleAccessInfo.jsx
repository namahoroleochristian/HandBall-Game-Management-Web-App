import React from 'react';
import Icon from '../../../components/AppIcon';

const RoleAccessInfo = () => {
  const roles = [
    { 
      name: 'Super Admin', 
      icon: 'Shield', 
      color: 'text-destructive',
      description: 'Full system control'
    },
    { 
      name: 'Competition Admin', 
      icon: 'Settings', 
      color: 'text-primary',
      description: 'Tournament management'
    },
    { 
      name: 'Match Statistician', 
      icon: 'Activity', 
      color: 'text-accent',
      description: 'Live data entry'
    },
    { 
      name: 'Analyst', 
      icon: 'BarChart3', 
      color: 'text-secondary',
      description: 'Advanced analytics'
    },
    { 
      name: 'Coach', 
      icon: 'Users', 
      color: 'text-success',
      description: 'Team insights'
    },
    { 
      name: 'Viewer', 
      icon: 'Eye', 
      color: 'text-muted-foreground',
      description: 'Read-only access'
    }
  ];

  return (
    <div className="mt-6 md:mt-8 p-4 md:p-5 bg-muted/50 rounded-lg border border-border">
      <div className="flex items-center gap-2 mb-3 md:mb-4">
        <Icon name="Info" size={18} className="text-primary" />
        <h3 className="text-sm md:text-base font-semibold text-foreground">
          Role-Based Access
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
        {roles?.map((role) => (
          <div 
            key={role?.name}
            className="flex items-center gap-2 p-2 md:p-3 bg-card rounded-md border border-border/50 hover:border-border transition-colors duration-250"
          >
            <Icon name={role?.icon} size={16} className={role?.color} />
            <div className="flex-1 min-w-0">
              <p className="text-xs md:text-sm font-medium text-foreground truncate">
                {role?.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {role?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleAccessInfo;