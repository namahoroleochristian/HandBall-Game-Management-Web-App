import React, { useState } from 'react';
import Icon from '../AppIcon';

const QuickActionToolbar = ({ userRole = 'super-admin' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getQuickActions = () => {
    const commonActions = [
      { label: 'Start New Match', icon: 'Play', action: 'start-match', roles: ['super-admin', 'competition-admin'] },
      { label: 'Emergency Stop', icon: 'AlertTriangle', action: 'emergency-stop', roles: ['super-admin', 'competition-admin'] },
      { label: 'Quick Stats', icon: 'BarChart3', action: 'quick-stats', roles: ['super-admin', 'competition-admin', 'analyst', 'coach'] },
      { label: 'Export Data', icon: 'Download', action: 'export-data', roles: ['super-admin', 'competition-admin', 'analyst'] },
      { label: 'Live Support', icon: 'MessageCircle', action: 'support', roles: ['super-admin', 'competition-admin', 'match-statistician'] }
    ];

    return commonActions?.filter(action => action?.roles?.includes(userRole));
  };

  const handleActionClick = (action) => {
    console.log(`Quick action: ${action}`);
    setIsMenuOpen(false);
  };

  const quickActions = getQuickActions();

  if (quickActions?.length === 0) {
    return null;
  }

  return (
    <div className="quick-action-toolbar">
      {isMenuOpen && (
        <>
          <div 
            className="fixed inset-0 z-[795]" 
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="quick-action-menu">
            {quickActions?.map((action) => (
              <button
                key={action?.action}
                onClick={() => handleActionClick(action?.action)}
                className="quick-action-item"
              >
                <Icon name={action?.icon} size={18} />
                <span>{action?.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="quick-action-fab"
        aria-label="Quick actions"
      >
        <Icon name={isMenuOpen ? 'X' : 'Zap'} size={24} />
      </button>
    </div>
  );
};

export default QuickActionToolbar;