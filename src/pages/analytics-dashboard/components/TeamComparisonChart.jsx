import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const TeamComparisonChart = ({ data, title, metric }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-sm overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">{title}</h3>
          <Icon name="BarChart3" size={20} className="text-primary" />
        </div>
      </div>
      <div className="p-4 md:p-6">
        <div className="w-full h-64 md:h-80" aria-label={`${title} Bar Chart`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="team" 
                tick={{ fill: 'var(--color-foreground)', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis tick={{ fill: 'var(--color-foreground)', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-popover)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-popover-foreground)'
                }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
              <Bar 
                dataKey={metric} 
                fill="var(--color-primary)" 
                radius={[8, 8, 0, 0]}
                name={metric?.charAt(0)?.toUpperCase() + metric?.slice(1)}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TeamComparisonChart;