import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const LanguageSelector = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' }
  ];

  const currentLanguage = languages?.find(lang => lang?.code === selectedLanguage);

  const handleLanguageChange = (code) => {
    setSelectedLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-md hover:bg-muted transition-colors duration-250 text-sm md:text-base"
      >
        <span className="text-lg md:text-xl">{currentLanguage?.flag}</span>
        <span className="text-foreground font-medium hidden md:inline">
          {currentLanguage?.name}
        </span>
        <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
      </button>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-[1005]" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full right-0 mt-2 w-48 bg-popover rounded-lg shadow-elevation-lg z-[1010] py-2 border border-border">
            {languages?.map((language) => (
              <button
                key={language?.code}
                onClick={() => handleLanguageChange(language?.code)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors duration-250 ${
                  selectedLanguage === language?.code
                    ? 'bg-primary text-primary-foreground'
                    : 'text-popover-foreground hover:bg-muted'
                }`}
              >
                <span className="text-lg">{language?.flag}</span>
                <span className="font-medium">{language?.name}</span>
                {selectedLanguage === language?.code && (
                  <Icon name="Check" size={16} className="ml-auto" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;