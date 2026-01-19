import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const GroupStandingsTable = ({ group }) => {
  const getPositionColor = (position) => {
    if (position <= 2) return 'bg-success/10 border-l-4 border-success';
    if (position === 3) return 'bg-warning/10 border-l-4 border-warning';
    return '';
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md overflow-hidden">
      <div className="bg-primary text-primary-foreground px-4 md:px-6 py-3 md:py-4">
        <h3 className="text-lg md:text-xl font-semibold">{group?.name}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-3 md:px-4 py-2 md:py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Pos
              </th>
              <th className="px-3 md:px-4 py-2 md:py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Team
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                P
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                W
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                D
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                L
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                GF
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                GA
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                GD
              </th>
              <th className="px-2 md:px-3 py-2 md:py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Pts
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {group?.teams?.map((team) => (
              <tr
                key={team?.id}
                className={`hover:bg-muted/50 transition-colors ${getPositionColor(team?.position)}`}
              >
                <td className="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground data-text">{team?.position}</span>
                    {team?.position <= 2 && <Icon name="TrendingUp" size={14} className="text-success" />}
                  </div>
                </td>
                <td className="px-3 md:px-4 py-3 md:py-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={team?.flag}
                      alt={team?.flagAlt}
                      className="w-6 h-6 md:w-8 md:h-8 rounded object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{team?.name}</div>
                      <div className="text-xs text-muted-foreground">{team?.code}</div>
                    </div>
                  </div>
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm text-foreground data-text whitespace-nowrap">
                  {team?.played}
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm text-foreground data-text whitespace-nowrap">
                  {team?.won}
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm text-foreground data-text whitespace-nowrap">
                  {team?.drawn}
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm text-foreground data-text whitespace-nowrap">
                  {team?.lost}
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm text-foreground data-text whitespace-nowrap">
                  {team?.goalsFor}
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm text-foreground data-text whitespace-nowrap">
                  {team?.goalsAgainst}
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm font-medium data-text whitespace-nowrap">
                  <span className={team?.goalDifference >= 0 ? 'text-success' : 'text-destructive'}>
                    {team?.goalDifference > 0 ? '+' : ''}{team?.goalDifference}
                  </span>
                </td>
                <td className="px-2 md:px-3 py-3 md:py-4 text-center text-sm font-bold text-foreground data-text whitespace-nowrap">
                  {team?.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-muted px-4 md:px-6 py-3 border-t border-border">
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded" />
            <span>Qualified for Quarterfinals</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-warning rounded" />
            <span>Possible Qualification</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupStandingsTable;