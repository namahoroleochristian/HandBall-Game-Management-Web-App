import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TeamProfileCard = ({ team, onEdit }) => {
  return (
    <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-lg overflow-hidden bg-muted">
            <Image
              src={team?.flag}
              alt={team?.flagAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {team?.name}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-sm md:text-base text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Icon name="MapPin" size={16} />
                  {team?.country}
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="Calendar" size={16} />
                  Registered: {team?.registrationDate}
                </span>
              </div>
            </div>
            <button
              onClick={onEdit}
              className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-smooth text-sm md:text-base"
            >
              <Icon name="Edit" size={18} />
              Edit Team
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-muted rounded-lg p-3 md:p-4">
              <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm mb-1">
                <Icon name="Users" size={16} />
                Squad Size
              </div>
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {team?.squadSize}
              </div>
            </div>

            <div className="bg-muted rounded-lg p-3 md:p-4">
              <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm mb-1">
                <Icon name="Shield" size={16} />
                Group
              </div>
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {team?.group}
              </div>
            </div>

            <div className="bg-muted rounded-lg p-3 md:p-4">
              <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm mb-1">
                <Icon name="Trophy" size={16} />
                Status
              </div>
              <div className={`text-xl md:text-2xl font-bold ${
                team?.status === 'Active' ? 'text-success' : 'text-warning'
              }`}>
                {team?.status}
              </div>
            </div>
          </div>

          <div className="mt-4 md:mt-6">
            <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">
              Coaching Staff
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {team?.staff?.map((member) => (
                <div key={member?.id} className="flex items-center gap-3 bg-muted rounded-lg p-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-primary flex-shrink-0">
                    <Image
                      src={member?.photo}
                      alt={member?.photoAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm md:text-base font-medium text-foreground truncate">
                      {member?.name}
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground">
                      {member?.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamProfileCard;