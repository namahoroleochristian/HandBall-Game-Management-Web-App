import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import UserRoleIndicator from '../../components/ui/UserRoleIndicator';
import LiveMatchStatusBar from '../../components/ui/LiveMatchStatusBar';
import TournamentContextHeader from '../../components/ui/TournamentContextHeader';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import LiveMatchCard from './components/LiveMatchCard';
import GroupStandingsTable from './components/GroupStandingsTable';
import UpcomingFixturesPanel from './components/UpcomingFixturesPanel';
import TournamentStatsOverview from './components/TournamentStatsOverview';
import TopScorersPanel from './components/TopScorersPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TournamentDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const liveMatches = [
  {
    id: "match-001",
    status: "live",
    statusLabel: "LIVE - 1st Half",
    teamA: "Egypt",
    teamACode: "EGY",
    teamAFlag: "https://images.unsplash.com/photo-1678371839264-8fdb3c514ed8",
    teamAFlagAlt: "Egyptian flag with red white and black horizontal stripes and golden eagle emblem in center",
    scoreA: 18,
    teamB: "Tunisia",
    teamBCode: "TUN",
    teamBFlag: "https://images.unsplash.com/photo-1663429311243-095fe985a3f4",
    teamBFlagAlt: "Tunisian flag with red background and white circle containing red crescent and star",
    scoreB: 15,
    venue: "Cairo Stadium Arena",
    matchClock: 24.35,
    lastEvent: "Goal by Ahmed Hassan (EGY) - Fast break"
  },
  {
    id: "match-002",
    status: "live",
    statusLabel: "LIVE - 2nd Half",
    teamA: "Algeria",
    teamACode: "ALG",
    teamAFlag: "https://images.unsplash.com/photo-1576424994051-088f5e37e13b",
    teamAFlagAlt: "Algerian flag with vertical green and white stripes and red crescent star in center",
    scoreA: 22,
    teamB: "Morocco",
    teamBCode: "MAR",
    teamBFlag: "https://images.unsplash.com/photo-1679480120958-870d83a90614",
    teamBFlagAlt: "Moroccan flag with red background and green pentagram star in center",
    scoreB: 24,
    venue: "Alexandria Sports Hall",
    matchClock: 47.12,
    lastEvent: "Save by Youssef Benali (MAR) - Penalty"
  },
  {
    id: "match-003",
    status: "halftime",
    statusLabel: "Half Time",
    teamA: "Angola",
    teamACode: "ANG",
    teamAFlag: "https://images.unsplash.com/photo-1669065504399-f40e1be79dff",
    teamAFlagAlt: "Angolan flag with horizontal red and black stripes with yellow emblem in center",
    scoreA: 14,
    teamB: "Cameroon",
    teamBCode: "CMR",
    teamBFlag: "https://img.rocket.new/generatedImages/rocket_gen_img_1b61a7080-1766792061461.png",
    teamBFlagAlt: "Cameroonian flag with vertical green red and yellow stripes and yellow star in center",
    scoreB: 13,
    venue: "Giza Sports Complex",
    matchClock: 30.0,
    lastEvent: null
  }];


  const groupStandings = [
  {
    id: "group-a",
    name: "Group A",
    teams: [
    {
      id: "team-egy",
      position: 1,
      name: "Egypt",
      code: "EGY",
      flag: "https://images.unsplash.com/photo-1678371839264-8fdb3c514ed8",
      flagAlt: "Egyptian flag with red white and black horizontal stripes and golden eagle emblem in center",
      played: 3,
      won: 3,
      drawn: 0,
      lost: 0,
      goalsFor: 87,
      goalsAgainst: 72,
      goalDifference: 15,
      points: 6
    },
    {
      id: "team-tun",
      position: 2,
      name: "Tunisia",
      code: "TUN",
      flag: "https://images.unsplash.com/photo-1663429311243-095fe985a3f4",
      flagAlt: "Tunisian flag with red background and white circle containing red crescent and star",
      played: 3,
      won: 2,
      drawn: 0,
      lost: 1,
      goalsFor: 81,
      goalsAgainst: 78,
      goalDifference: 3,
      points: 4
    },
    {
      id: "team-ken",
      position: 3,
      name: "Kenya",
      code: "KEN",
      flag: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce456f47-1765101870968.png",
      flagAlt: "Kenyan flag with horizontal black red and green stripes with white borders and traditional shield in center",
      played: 3,
      won: 1,
      drawn: 0,
      lost: 2,
      goalsFor: 75,
      goalsAgainst: 82,
      goalDifference: -7,
      points: 2
    },
    {
      id: "team-nig",
      position: 4,
      name: "Nigeria",
      code: "NIG",
      flag: "https://images.unsplash.com/photo-1638969991537-922d8484ab03",
      flagAlt: "Nigerian flag with vertical green white and green stripes",
      played: 3,
      won: 0,
      drawn: 0,
      lost: 3,
      goalsFor: 68,
      goalsAgainst: 79,
      goalDifference: -11,
      points: 0
    }]

  },
  {
    id: "group-b",
    name: "Group B",
    teams: [
    {
      id: "team-alg",
      position: 1,
      name: "Algeria",
      code: "ALG",
      flag: "https://images.unsplash.com/photo-1576424994051-088f5e37e13b",
      flagAlt: "Algerian flag with vertical green and white stripes and red crescent star in center",
      played: 3,
      won: 2,
      drawn: 1,
      lost: 0,
      goalsFor: 84,
      goalsAgainst: 76,
      goalDifference: 8,
      points: 5
    },
    {
      id: "team-mar",
      position: 2,
      name: "Morocco",
      code: "MAR",
      flag: "https://images.unsplash.com/photo-1679480120958-870d83a90614",
      flagAlt: "Moroccan flag with red background and green pentagram star in center",
      played: 3,
      won: 2,
      drawn: 1,
      lost: 0,
      goalsFor: 82,
      goalsAgainst: 75,
      goalDifference: 7,
      points: 5
    },
    {
      id: "team-ang",
      position: 3,
      name: "Angola",
      code: "ANG",
      flag: "https://images.unsplash.com/photo-1669065504399-f40e1be79dff",
      flagAlt: "Angolan flag with horizontal red and black stripes with yellow emblem in center",
      played: 3,
      won: 1,
      drawn: 0,
      lost: 2,
      goalsFor: 77,
      goalsAgainst: 81,
      goalDifference: -4,
      points: 2
    },
    {
      id: "team-cmr",
      position: 4,
      name: "Cameroon",
      code: "CMR",
      flag: "https://img.rocket.new/generatedImages/rocket_gen_img_1b61a7080-1766792061461.png",
      flagAlt: "Cameroonian flag with vertical green red and yellow stripes and yellow star in center",
      played: 3,
      won: 0,
      drawn: 0,
      lost: 3,
      goalsFor: 71,
      goalsAgainst: 82,
      goalDifference: -11,
      points: 0
    }]

  }];


  const upcomingFixtures = [
  {
    id: "fixture-001",
    dateTime: "18 Jan 2026, 18:00",
    teamA: "Egypt",
    teamAFlag: "https://images.unsplash.com/photo-1678371839264-8fdb3c514ed8",
    teamAFlagAlt: "Egyptian flag with red white and black horizontal stripes and golden eagle emblem in center",
    teamB: "Algeria",
    teamBFlag: "https://images.unsplash.com/photo-1576424994051-088f5e37e13b",
    teamBFlagAlt: "Algerian flag with vertical green and white stripes and red crescent star in center",
    venue: "Cairo Stadium Arena"
  },
  {
    id: "fixture-002",
    dateTime: "18 Jan 2026, 20:30",
    teamA: "Tunisia",
    teamAFlag: "https://images.unsplash.com/photo-1663429311243-095fe985a3f4",
    teamAFlagAlt: "Tunisian flag with red background and white circle containing red crescent and star",
    teamB: "Morocco",
    teamBFlag: "https://images.unsplash.com/photo-1679480120958-870d83a90614",
    teamBFlagAlt: "Moroccan flag with red background and green pentagram star in center",
    venue: "Alexandria Sports Hall"
  },
  {
    id: "fixture-003",
    dateTime: "19 Jan 2026, 16:00",
    teamA: "Angola",
    teamAFlag: "https://images.unsplash.com/photo-1669065504399-f40e1be79dff",
    teamAFlagAlt: "Angolan flag with horizontal red and black stripes with yellow emblem in center",
    teamB: "Kenya",
    teamBFlag: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce456f47-1765101870968.png",
    teamBFlagAlt: "Kenyan flag with horizontal black red and green stripes with white borders and traditional shield in center",
    venue: "Giza Sports Complex"
  },
  {
    id: "fixture-004",
    dateTime: "19 Jan 2026, 18:30",
    teamA: "Cameroon",
    teamAFlag: "https://img.rocket.new/generatedImages/rocket_gen_img_1b61a7080-1766792061461.png",
    teamAFlagAlt: "Cameroonian flag with vertical green red and yellow stripes and yellow star in center",
    teamB: "Nigeria",
    teamBFlag: "https://images.unsplash.com/photo-1638969991537-922d8484ab03",
    teamBFlagAlt: "Nigerian flag with vertical green white and green stripes",
    venue: "Cairo Stadium Arena"
  }];


  const tournamentStats = {
    totalMatches: 24,
    liveMatches: 3,
    totalGoals: 1247,
    avgGoalsPerMatch: 51.96
  };

  const topScorers = [
  {
    id: "scorer-001",
    name: "Ahmed Hassan",
    team: "Egypt",
    teamFlag: "https://images.unsplash.com/photo-1678371839264-8fdb3c514ed8",
    teamFlagAlt: "Egyptian flag with red white and black horizontal stripes and golden eagle emblem in center",
    goals: 32,
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1f6c8707a-1767824356776.png",
    photoAlt: "Professional male handball player in red jersey with number seven holding ball during match action"
  },
  {
    id: "scorer-002",
    name: "Youssef Benali",
    team: "Morocco",
    teamFlag: "https://images.unsplash.com/photo-1679480120958-870d83a90614",
    teamFlagAlt: "Moroccan flag with red background and green pentagram star in center",
    goals: 28,
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d91e6e7c-1764678800613.png",
    photoAlt: "Athletic male handball goalkeeper in green uniform making diving save motion during competitive match"
  },
  {
    id: "scorer-003",
    name: "Karim Boudiaf",
    team: "Algeria",
    teamFlag: "https://images.unsplash.com/photo-1576424994051-088f5e37e13b",
    teamFlagAlt: "Algerian flag with vertical green and white stripes and red crescent star in center",
    goals: 26,
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1da157729-1767824357140.png",
    photoAlt: "Focused male handball player in white jersey preparing to throw ball during intense tournament game"
  },
  {
    id: "scorer-004",
    name: "Mohamed Saad",
    team: "Tunisia",
    teamFlag: "https://images.unsplash.com/photo-1663429311243-095fe985a3f4",
    teamFlagAlt: "Tunisian flag with red background and white circle containing red crescent and star",
    goals: 24,
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_18b8a1889-1765216935393.png",
    photoAlt: "Determined male handball athlete in red uniform executing powerful shooting technique during championship"
  },
  {
    id: "scorer-005",
    name: "João Silva",
    team: "Angola",
    teamFlag: "https://images.unsplash.com/photo-1669065504399-f40e1be79dff",
    teamFlagAlt: "Angolan flag with horizontal red and black stripes with yellow emblem in center",
    goals: 22,
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_18b8a1889-1765216935393.png",
    photoAlt: "Skilled male handball wing player in yellow jersey demonstrating fast break attacking movement"
  }];


  const filteredGroups = selectedGroup === 'all' ?
  groupStandings :
  groupStandings?.filter((group) => group?.id === selectedGroup);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <LiveMatchStatusBar liveMatches={liveMatches?.filter((m) => m?.status === 'live')} />
      <div className="pt-16 lg:pt-28">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6 md:mb-8">
            <div className="flex-1 w-full lg:w-auto">
              <TournamentContextHeader
                tournamentName="27th Men's Senior Handball Africa Cup of Nations"
                tournamentStage="Group Stage - Round 3" />

            </div>
            
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <UserRoleIndicator
                userName="Competition Admin"
                userRole="competition-admin"
                userInitials="CA" />

            </div>
          </div>

          <TournamentStatsOverview stats={tournamentStats} />

          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${
                activeTab === 'overview' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`
                }>

                <Icon name="LayoutDashboard" size={16} className="inline-block mr-2" />
                Overview
              </button>
              <button
                onClick={() => setActiveTab('standings')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${
                activeTab === 'standings' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`
                }>

                <Icon name="Trophy" size={16} className="inline-block mr-2" />
                Standings
              </button>
              <button
                onClick={() => setActiveTab('fixtures')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${
                activeTab === 'fixtures' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`
                }>

                <Icon name="Calendar" size={16} className="inline-block mr-2" />
                Fixtures
              </button>
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <Button
                variant="outline"
                iconName="Users"
                iconPosition="left"
                onClick={() => navigate('/team-squad-management')}
                className="flex-1 sm:flex-none">

                Manage Teams
              </Button>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={() => navigate('/live-data-entry-panel')}
                className="flex-1 sm:flex-none">

                New Match
              </Button>
            </div>
          </div>

          {activeTab === 'overview' &&
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-4 md:mb-6">
                    Live & Recent Matches
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {liveMatches?.map((match) =>
                  <LiveMatchCard key={match?.id} match={match} />
                  )}
                  </div>
                </div>

                <UpcomingFixturesPanel fixtures={upcomingFixtures} />
              </div>

              <div className="space-y-6">
                <TopScorersPanel scorers={topScorers} />

                <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <Button
                    variant="outline"
                    fullWidth
                    iconName="BarChart3"
                    iconPosition="left"
                    onClick={() => navigate('/analytics-dashboard')}>

                      View Analytics
                    </Button>
                    <Button
                    variant="outline"
                    fullWidth
                    iconName="FileText"
                    iconPosition="left">

                      Generate Reports
                    </Button>
                    <Button
                    variant="outline"
                    fullWidth
                    iconName="Settings"
                    iconPosition="left">

                      Tournament Settings
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          }

          {activeTab === 'standings' &&
          <div>
              <div className="flex items-center gap-3 mb-6 overflow-x-auto">
                <button
                onClick={() => setSelectedGroup('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${
                selectedGroup === 'all' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`
                }>

                  All Groups
                </button>
                {groupStandings?.map((group) =>
              <button
                key={group?.id}
                onClick={() => setSelectedGroup(group?.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth whitespace-nowrap ${
                selectedGroup === group?.id ?
                'bg-primary text-primary-foreground' :
                'bg-muted text-muted-foreground hover:bg-muted/80'}`
                }>

                    {group?.name}
                  </button>
              )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                {filteredGroups?.map((group) =>
              <GroupStandingsTable key={group?.id} group={group} />
              )}
              </div>
            </div>
          }

          {activeTab === 'fixtures' &&
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <UpcomingFixturesPanel fixtures={upcomingFixtures} />
              
              <div className="bg-card rounded-lg shadow-elevation-md p-4 md:p-6">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">
                    Match Schedule
                  </h3>
                  <Icon name="Calendar" size={20} className="text-muted-foreground" />
                </div>
                <div className="space-y-4">
                  <div className="text-center py-12">
                    <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Full schedule calendar view coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
      <QuickActionToolbar userRole="competition-admin" />
    </div>);

};

export default TournamentDashboard;