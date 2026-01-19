import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Dashboard', path: '/tournament-dashboard', icon: 'LayoutDashboard' },
    { label: 'Teams', path: '/team-squad-management', icon: 'Users' },
    { label: 'Live Match', path: '/live-match-dashboard', icon: 'Activity' },
    { label: 'Analytics', path: '/analytics-dashboard', icon: 'BarChart3' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location?.pathname === path;

  return (
    <>
      <header className="header-nav">
        <div className="header-nav-container">
          <div className="header-nav-logo">
            <div className="header-nav-logo-icon">
              <Icon name="Dribbble" size={24} color="#FFFFFF" />
            </div>
            <span className="header-nav-logo-text">HandballTracker</span>
          </div>

          <nav className="header-nav-menu">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`header-nav-item ${isActive(item?.path) ? 'active' : ''}`}
              >
                <Icon name={item?.icon} size={18} className="inline-block mr-2" />
                {item?.label}
              </button>
            ))}
          </nav>

          <div className="header-nav-actions">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="header-mobile-toggle"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="header-mobile-menu">
          <nav className="header-mobile-menu-content">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`header-mobile-menu-item ${isActive(item?.path) ? 'active' : ''}`}
              >
                <Icon name={item?.icon} size={20} className="inline-block mr-3" />
                {item?.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;