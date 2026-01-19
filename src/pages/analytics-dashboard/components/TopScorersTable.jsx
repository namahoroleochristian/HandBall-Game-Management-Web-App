import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TopScorersTable = ({ scorers, onPlayerClick }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-sm overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-semibold text-foreground">Top Scorers</h3>
          <Icon name="Trophy" size={20} className="text-accent" />
        </div>
      </div>
      <div className="overflow-x-auto scrollbar-custom">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-xs md:text-sm font-medium text-muted-foreground">Rank</th>
              <th className="px-4 py-3 text-left text-xs md:text-sm font-medium text-muted-foreground">Player</th>
              <th className="px-4 py-3 text-center text-xs md:text-sm font-medium text-muted-foreground">Team</th>
              <th className="px-4 py-3 text-center text-xs md:text-sm font-medium text-muted-foreground">Goals</th>
              <th className="px-4 py-3 text-center text-xs md:text-sm font-medium text-muted-foreground">Assists</th>
              <th className="px-4 py-3 text-center text-xs md:text-sm font-medium text-muted-foreground">Efficiency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {scorers?.map((scorer, index) => (
              <tr 
                key={scorer?.id}
                onClick={() => onPlayerClick(scorer?.id)}
                className="hover:bg-muted transition-colors duration-250 cursor-pointer"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {index < 3 ? (
                      <Icon 
                        name="Medal" 
                        size={18} 
                        color={index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32'} 
                      />
                    ) : (
                      <span className="text-sm font-medium text-muted-foreground w-5 text-center">
                        {index + 1}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image 
                        src={scorer?.avatar} 
                        alt={scorer?.avatarAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm md:text-base font-medium text-foreground truncate">
                        {scorer?.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">#{scorer?.number}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs md:text-sm text-foreground font-medium">
                    {scorer?.team}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-sm md:text-base font-bold text-primary data-text">
                    {scorer?.goals}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-sm md:text-base text-foreground data-text">
                    {scorer?.assists}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-sm md:text-base text-success font-medium data-text">
                    {scorer?.efficiency}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopScorersTable;