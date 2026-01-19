import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ filters, onFilterChange, onApplyFilters, onResetFilters }) => {
  const tournamentStages = [
    { value: 'all', label: 'All Stages' },
    { value: 'group', label: 'Group Stage' },
    { value: 'quarter', label: 'Quarterfinals' },
    { value: 'semi', label: 'Semifinals' },
    { value: 'final', label: 'Finals' }
  ];

  const teams = [
    { value: 'all', label: 'All Teams' },
    { value: 'EGY', label: 'Egypt' },
    { value: 'TUN', label: 'Tunisia' },
    { value: 'ALG', label: 'Algeria' },
    { value: 'MAR', label: 'Morocco' },
    { value: 'ANG', label: 'Angola' },
    { value: 'CGO', label: 'Congo' }
  ];

  const statisticalCategories = [
    { value: 'all', label: 'All Categories' },
    { value: 'scoring', label: 'Scoring' },
    { value: 'goalkeeping', label: 'Goalkeeping' },
    { value: 'efficiency', label: 'Efficiency' },
    { value: 'discipline', label: 'Discipline' }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg md:text-xl font-semibold text-foreground">Filters</h3>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          iconName="RotateCcw"
          onClick={onResetFilters}
        >
          Reset
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Tournament Stage"
          options={tournamentStages}
          value={filters?.stage}
          onChange={(value) => onFilterChange('stage', value)}
        />
        
        <Select
          label="Team"
          options={teams}
          value={filters?.team}
          onChange={(value) => onFilterChange('team', value)}
          searchable
        />
        
        <Select
          label="Statistical Category"
          options={statisticalCategories}
          value={filters?.category}
          onChange={(value) => onFilterChange('category', value)}
        />
        
        <div className="flex items-end">
          <Button 
            variant="default" 
            fullWidth 
            iconName="Search"
            onClick={onApplyFilters}
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;