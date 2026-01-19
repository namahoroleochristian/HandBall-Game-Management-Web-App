import React from 'react';
import LoginForm from './components/LoginForm';
import TournamentBranding from './components/TournamentBranding';
import RoleAccessInfo from './components/RoleAccessInfo';
import SystemStatus from './components/SystemStatus';
import LanguageSelector from './components/LanguageSelector';
import SecurityFeatures from './components/SecurityFeatures';

const LoginAuthentication = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="absolute top-4 right-4 md:top-6 md:right-6 lg:top-8 lg:right-8 z-10">
        <LanguageSelector />
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-8 md:px-6 md:py-12 lg:px-8">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
            <div className="flex flex-col justify-center">
              <div className="w-full max-w-md mx-auto lg:mx-0">
                <TournamentBranding />
                
                <div className="bg-card rounded-xl shadow-elevation-lg border border-border p-6 md:p-8">
                  <div className="mb-6 md:mb-8">
                    <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                      Welcome Back
                    </h2>
                    <p className="text-sm md:text-base text-muted-foreground">
                      Sign in to access the tournament management system
                    </p>
                  </div>

                  <LoginForm />

                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-xs md:text-sm text-center text-muted-foreground">
                      Protected by enterprise-grade security protocols
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:gap-8">
              <RoleAccessInfo />
              <SystemStatus />
              <SecurityFeatures />
            </div>
          </div>
        </div>
      </div>
      <footer className="py-4 md:py-6 border-t border-border bg-card">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
            <p className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
              &copy; {new Date()?.getFullYear()} HandballTracker. All rights reserved.
            </p>
            <div className="flex items-center gap-4 md:gap-6">
              <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors duration-250">
                Privacy Policy
              </a>
              <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors duration-250">
                Terms of Service
              </a>
              <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors duration-250">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LoginAuthentication;