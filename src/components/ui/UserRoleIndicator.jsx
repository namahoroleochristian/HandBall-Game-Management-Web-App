import React, { useState } from 'react';
import Icon from '../AppIcon';

const UserRoleIndicator = ({ userName = 'Admin User', userRole = 'super-admin', userInitials = 'AU' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const roleLabels = {
    'super-admin': 'Super Admin',
    'competition-admin': 'Competition Admin',
    'match-statistician': 'Match Statistician',
    'analyst': 'Analyst',
    'coach': 'Coach',
    'viewer': 'Viewer'
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    setIsMenuOpen(false);
  };

  const handleProfile = () => {
    console.log('Profile clicked');
    setIsMenuOpen(false);
  };

  return (
    <div className="relative">
      <div 
        className="user-role-indicator cursor-pointer"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <div className="user-avatar">
          {userInitials}
        </div>
        <div className="hidden md:flex flex-col items-start">
          <span className="text-sm font-medium text-foreground">{userName}</span>
          <span className={`user-role-badge ${userRole}`}>
            {roleLabels?.[userRole]}
          </span>
        </div>
        <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
      </div>
      {isMenuOpen && (
        <>
          <div 
            className="fixed inset-0 z-[1005]" 
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-56 bg-popover rounded-lg shadow-elevation-lg z-[1010] py-2">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-medium text-popover-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground mt-1">{roleLabels?.[userRole]}</p>
            </div>
            <button
              onClick={handleProfile}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-250"
            >
              <Icon name="User" size={16} />
              Profile Settings
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-destructive hover:bg-muted transition-colors duration-250"
            >
              <Icon name="LogOut" size={16} />
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default UserRoleIndicator;