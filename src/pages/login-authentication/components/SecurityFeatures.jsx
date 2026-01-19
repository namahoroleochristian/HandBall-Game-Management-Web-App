import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const features = [
    {
      icon: 'Lock',
      title: 'Encrypted Authentication',
      description: 'End-to-end encryption for all credentials'
    },
    {
      icon: 'FileText',
      title: 'Audit Trail Logging',
      description: 'Complete activity tracking and monitoring'
    },
    {
      icon: 'Shield',
      title: 'Role-Based Access',
      description: 'Granular permission control system'
    },
    {
      icon: 'Clock',
      title: 'Session Management',
      description: 'Automatic timeout and security protocols'
    }
  ];

  return (
    <div className="mt-6 md:mt-8">
      <div className="flex items-center gap-2 mb-4 md:mb-5">
        <Icon name="ShieldCheck" size={20} className="text-success" />
        <h3 className="text-sm md:text-base font-semibold text-foreground">
          Security Features
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {features?.map((feature) => (
          <div 
            key={feature?.title}
            className="flex items-start gap-3 p-3 md:p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-all duration-250"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={18} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs md:text-sm font-semibold text-foreground mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityFeatures;