import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ReportBuilder = ({ onGenerateReport }) => {
  const [selectedSections, setSelectedSections] = useState({
    topScorers: true,
    goalkeepers: true,
    teamStats: true,
    heatMaps: false,
    trends: true,
    advancedMetrics: false
  });

  const [reportFormat, setReportFormat] = useState('pdf');

  const reportSections = [
    { key: 'topScorers', label: 'Top Scorers', description: 'Leading goal scorers with statistics' },
    { key: 'goalkeepers', label: 'Goalkeeper Rankings', description: 'Save percentages and performance' },
    { key: 'teamStats', label: 'Team Statistics', description: 'Comprehensive team comparisons' },
    { key: 'heatMaps', label: 'Heat Maps', description: 'Court zone activity visualization' },
    { key: 'trends', label: 'Match Trends', description: 'Performance trends over time' },
    { key: 'advancedMetrics', label: 'Advanced Metrics', description: 'Possession, efficiency, and pressure' }
  ];

  const handleSectionToggle = (key) => {
    setSelectedSections(prev => ({ ...prev, [key]: !prev?.[key] }));
  };

  const handleGenerate = () => {
    const selectedCount = Object.values(selectedSections)?.filter(Boolean)?.length;
    if (selectedCount === 0) {
      alert('Please select at least one section to include in the report');
      return;
    }
    onGenerateReport({ sections: selectedSections, format: reportFormat });
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">Custom Report Builder</h3>
          <Icon name="FileText" size={20} className="text-primary" />
        </div>
      </div>
      <div className="p-4 md:p-6 space-y-4 md:space-y-6">
        <div>
          <p className="text-sm font-medium text-foreground mb-3">Select Report Sections</p>
          <div className="space-y-3">
            {reportSections?.map((section) => (
              <Checkbox
                key={section?.key}
                label={section?.label}
                description={section?.description}
                checked={selectedSections?.[section?.key]}
                onChange={() => handleSectionToggle(section?.key)}
              />
            ))}
          </div>
        </div>
        
        <div className="border-t border-border pt-4">
          <p className="text-sm font-medium text-foreground mb-3">Export Format</p>
          <div className="flex gap-3">
            <Button
              variant={reportFormat === 'pdf' ? 'default' : 'outline'}
              size="sm"
              iconName="FileText"
              onClick={() => setReportFormat('pdf')}
            >
              PDF
            </Button>
            <Button
              variant={reportFormat === 'csv' ? 'default' : 'outline'}
              size="sm"
              iconName="Table"
              onClick={() => setReportFormat('csv')}
            >
              CSV
            </Button>
          </div>
        </div>
        
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            fullWidth
            iconName="Download"
            onClick={handleGenerate}
          >
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReportBuilder;