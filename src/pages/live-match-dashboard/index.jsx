import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import UserRoleIndicator from '../../components/ui/UserRoleIndicator';
import LiveMatchStatusBar from '../../components/ui/LiveMatchStatusBar';
import TournamentContextHeader from '../../components/ui/TournamentContextHeader';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import LiveScoreboard from './components/LiveScoreboard';
import TeamLineupPanel from './components/TeamLineupPanel';
import RealTimeStatsPanel from './components/RealTimeStatsPanel';
import EventTimeline from './components/EventTimeline';
import HeatMapPanel from './components/HeatMapPanel';
import DisciplineTracker from './components/DisciplineTracker';
import GoalkeeperPerformancePanel from './components/GoalkeeperPerformancePanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LiveMatchDashboard = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');

  const mockMatchData = {
    id: "match-001",
    teamA: {
      name: "Egypt",
      code: "EGY",
      score: 18,
      coach: "Ahmed Hassan"
    },
    teamB: {
      name: "Tunisia",
      code: "TUN",
      score: 15,
      coach: "Mohamed Salah"
    },
    clock: 1680,
    period: "second-half",
    venue: "Cairo International Stadium",
    referee: "Jean-Pierre Dubois",
    date: "2026-01-18T15:30:00Z",
    startTime: "15:30"
  };

  const mockTeamAData = {
    name: "Egypt",
    code: "EGY",
    coach: "Ahmed Hassan",
    onCourt: [
    {
      id: "p1",
      number: 1,
      name: "Mohamed Ibrahim",
      position: "GK",
      goals: 0,
      isGoalkeeper: true,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d5eb7903-1763292941349.png",
      avatarAlt: "Professional headshot of Egyptian goalkeeper Mohamed Ibrahim with short black hair in red jersey"
    },
    {
      id: "p2",
      number: 7,
      name: "Ahmed Khalil",
      position: "LW",
      goals: 4,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1798ebe94-1766964329443.png",
      avatarAlt: "Athletic Egyptian left wing player Ahmed Khalil with determined expression in red team uniform"
    },
    {
      id: "p3",
      number: 10,
      name: "Omar Hassan",
      position: "CB",
      goals: 5,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1798ebe94-1766964329443.png",
      avatarAlt: "Egyptian center back Omar Hassan with focused look wearing red handball jersey number ten"
    },
    {
      id: "p4",
      number: 15,
      name: "Karim Mostafa",
      position: "RW",
      goals: 3,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1298f42ca-1768062403253.png",
      avatarAlt: "Right wing player Karim Mostafa from Egypt with athletic build in red team kit"
    },
    {
      id: "p5",
      number: 9,
      name: "Youssef Ali",
      position: "LB",
      goals: 4,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1048c5bfd-1768725628997.png",
      avatarAlt: "Egyptian left back Youssef Ali with confident smile wearing red handball uniform"
    },
    {
      id: "p6",
      number: 11,
      name: "Mahmoud Saeed",
      position: "RB",
      goals: 2,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1dfc3974f-1767710708566.png",
      avatarAlt: "Right back Mahmoud Saeed from Egypt with intense expression in red team jersey"
    },
    {
      id: "p7",
      number: 14,
      name: "Hassan Ahmed",
      position: "P",
      goals: 0,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_163e8b934-1768725626388.png",
      avatarAlt: "Egyptian pivot Hassan Ahmed with strong physique wearing red handball kit number fourteen"
    }],

    bench: [
    {
      id: "p8",
      number: 12,
      name: "Tarek Mohamed",
      position: "GK",
      avatar: "https://images.unsplash.com/photo-1687707803705-caf8ede7e0c6",
      avatarAlt: "Reserve goalkeeper Tarek Mohamed from Egypt with calm demeanor in red team uniform"
    },
    {
      id: "p9",
      number: 8,
      name: "Amr Khaled",
      position: "CB",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_19421623c-1768671662980.png",
      avatarAlt: "Egyptian substitute center back Amr Khaled with ready expression in red jersey"
    }],

    stats: {
      totalGoals: 18,
      shootingEfficiency: 62,
      saves: 12,
      turnovers: 8
    }
  };

  const mockTeamBData = {
    name: "Tunisia",
    code: "TUN",
    coach: "Mohamed Salah",
    onCourt: [
    {
      id: "p10",
      number: 1,
      name: "Aymen Ben Salah",
      position: "GK",
      goals: 0,
      isGoalkeeper: true,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b1da291b-1766794891526.png",
      avatarAlt: "Tunisian goalkeeper Aymen Ben Salah with focused gaze wearing white team jersey"
    },
    {
      id: "p11",
      number: 5,
      name: "Hamza Gharbi",
      position: "LW",
      goals: 3,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1572662ba-1767824357840.png",
      avatarAlt: "Left wing Hamza Gharbi from Tunisia with athletic stance in white handball uniform"
    },
    {
      id: "p12",
      number: 10,
      name: "Yassine Msakni",
      position: "CB",
      goals: 4,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12741b507-1768062403021.png",
      avatarAlt: "Tunisian center back Yassine Msakni with determined expression wearing white jersey number ten"
    },
    {
      id: "p13",
      number: 7,
      name: "Anis Slimani",
      position: "RW",
      goals: 3,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d89f91bc-1766496393736.png",
      avatarAlt: "Right wing player Anis Slimani from Tunisia with confident look in white team kit"
    },
    {
      id: "p14",
      number: 9,
      name: "Mohamed Drager",
      position: "LB",
      goals: 3,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_19cc29c9a-1768725625811.png",
      avatarAlt: "Tunisian left back Mohamed Drager with intense focus wearing white handball jersey"
    },
    {
      id: "p15",
      number: 11,
      name: "Ferjani Sassi",
      position: "RB",
      goals: 2,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c24a1b20-1763296562359.png",
      avatarAlt: "Right back Ferjani Sassi from Tunisia with athletic build in white team uniform"
    },
    {
      id: "p16",
      number: 13,
      name: "Naim Sliti",
      position: "P",
      goals: 0,
      isGoalkeeper: false,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_141b04a6d-1766835364024.png",
      avatarAlt: "Tunisian pivot Naim Sliti with strong presence wearing white handball kit number thirteen"
    }],

    bench: [
    {
      id: "p17",
      number: 12,
      name: "Farouk Ben Mustapha",
      position: "GK",
      avatar: "https://images.unsplash.com/photo-1666074572585-3b6513dbbb11",
      avatarAlt: "Reserve goalkeeper Farouk Ben Mustapha from Tunisia with calm expression in white jersey"
    },
    {
      id: "p18",
      number: 8,
      name: "Ellyes Skhiri",
      position: "CB",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_170d2a18f-1766772616197.png",
      avatarAlt: "Tunisian substitute center back Ellyes Skhiri with ready stance in white team uniform"
    }],

    stats: {
      totalGoals: 15,
      shootingEfficiency: 58,
      saves: 10,
      turnovers: 10
    }
  };

  const mockStatsData = {
    goals: { teamA: 18, teamB: 15 },
    shotsOnTarget: { teamA: 29, teamB: 26 },
    efficiency: { teamA: 62, teamB: 58 },
    saves: { teamA: 12, teamB: 10 },
    turnovers: { teamA: 8, teamB: 10 },
    fastBreaks: { teamA: 5, teamB: 3 },
    possession: { teamA: 54, teamB: 46 },
    momentum: 8,
    teamACode: "EGY",
    teamBCode: "TUN"
  };

  const mockEvents = [
  {
    id: "e1",
    timestamp: 1680,
    type: "goal",
    team: "A",
    teamCode: "EGY",
    playerNumber: 10,
    playerName: "Omar Hassan",
    playerAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1dc274a9e-1763295868785.png",
    playerAvatarAlt: "Egyptian center back Omar Hassan celebrating goal with raised arms in red jersey",
    description: "Goal from center back position",
    zone: "Center-6m"
  },
  {
    id: "e2",
    timestamp: 1645,
    type: "save",
    team: "B",
    teamCode: "TUN",
    playerNumber: 1,
    playerName: "Aymen Ben Salah",
    playerAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d91e6e7c-1764678800613.png",
    playerAvatarAlt: "Tunisian goalkeeper Aymen Ben Salah making diving save in white uniform",
    description: "Goalkeeper save from wing shot",
    zone: "Left-Wing"
  },
  {
    id: "e3",
    timestamp: 1620,
    type: "two-minute",
    team: "A",
    teamCode: "EGY",
    playerNumber: 9,
    playerName: "Youssef Ali",
    playerAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_109f08c1f-1768200397238.png",
    playerAvatarAlt: "Egyptian left back Youssef Ali receiving yellow card from referee in red jersey",
    description: "2-minute suspension for defensive foul",
    zone: null
  },
  {
    id: "e4",
    timestamp: 1590,
    type: "goal",
    team: "B",
    teamCode: "TUN",
    playerNumber: 10,
    playerName: "Yassine Msakni",
    playerAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1af8e71db-1765652716688.png",
    playerAvatarAlt: "Tunisian center back Yassine Msakni scoring goal with powerful shot in white kit",
    description: "Fast break goal",
    zone: "Center-9m"
  },
  {
    id: "e5",
    timestamp: 1560,
    type: "goal",
    team: "A",
    teamCode: "EGY",
    playerNumber: 7,
    playerName: "Ahmed Khalil",
    playerAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1dc274a9e-1763295868785.png",
    playerAvatarAlt: "Egyptian left wing Ahmed Khalil celebrating wing goal in red team uniform",
    description: "Wing shot goal",
    zone: "Left-Wing"
  }];


  const mockHeatMapData = {
    A: {
      code: "EGY",
      goals: {
        zones: [
        { value: 2 }, { value: 1 }, { value: 3 }, { value: 2 }, { value: 1 }, { value: 2 },
        { value: 1 }, { value: 4 }, { value: 5 }, { value: 4 }, { value: 2 }, { value: 1 },
        { value: 0 }, { value: 3 }, { value: 6 }, { value: 5 }, { value: 3 }, { value: 1 },
        { value: 1 }, { value: 2 }, { value: 4 }, { value: 3 }, { value: 2 }, { value: 1 }],

        totalActions: 18,
        hotZone: "Center-6m",
        efficiency: 62
      },
      shots: {
        zones: [
        { value: 3 }, { value: 2 }, { value: 5 }, { value: 3 }, { value: 2 }, { value: 3 },
        { value: 2 }, { value: 6 }, { value: 8 }, { value: 6 }, { value: 3 }, { value: 2 },
        { value: 1 }, { value: 5 }, { value: 9 }, { value: 7 }, { value: 4 }, { value: 2 },
        { value: 2 }, { value: 3 }, { value: 6 }, { value: 5 }, { value: 3 }, { value: 2 }],

        totalActions: 29,
        hotZone: "Center-6m",
        efficiency: 62
      },
      saves: {
        zones: [
        { value: 1 }, { value: 0 }, { value: 2 }, { value: 1 }, { value: 0 }, { value: 1 },
        { value: 0 }, { value: 2 }, { value: 3 }, { value: 2 }, { value: 1 }, { value: 0 },
        { value: 0 }, { value: 1 }, { value: 3 }, { value: 2 }, { value: 1 }, { value: 0 },
        { value: 0 }, { value: 1 }, { value: 2 }, { value: 1 }, { value: 1 }, { value: 0 }],

        totalActions: 12,
        hotZone: "Center-6m",
        efficiency: 46
      }
    },
    B: {
      code: "TUN",
      goals: {
        zones: [
        { value: 1 }, { value: 2 }, { value: 2 }, { value: 3 }, { value: 1 }, { value: 2 },
        { value: 2 }, { value: 3 }, { value: 4 }, { value: 3 }, { value: 2 }, { value: 1 },
        { value: 1 }, { value: 2 }, { value: 5 }, { value: 4 }, { value: 2 }, { value: 1 },
        { value: 0 }, { value: 2 }, { value: 3 }, { value: 2 }, { value: 1 }, { value: 1 }],

        totalActions: 15,
        hotZone: "Center-6m",
        efficiency: 58
      },
      shots: {
        zones: [
        { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 }, { value: 2 }, { value: 3 },
        { value: 3 }, { value: 5 }, { value: 7 }, { value: 5 }, { value: 3 }, { value: 2 },
        { value: 2 }, { value: 4 }, { value: 8 }, { value: 6 }, { value: 3 }, { value: 2 },
        { value: 1 }, { value: 3 }, { value: 5 }, { value: 4 }, { value: 2 }, { value: 2 }],

        totalActions: 26,
        hotZone: "Center-6m",
        efficiency: 58
      },
      saves: {
        zones: [
        { value: 0 }, { value: 1 }, { value: 1 }, { value: 2 }, { value: 0 }, { value: 1 },
        { value: 1 }, { value: 2 }, { value: 2 }, { value: 2 }, { value: 1 }, { value: 0 },
        { value: 0 }, { value: 1 }, { value: 2 }, { value: 2 }, { value: 1 }, { value: 0 },
        { value: 0 }, { value: 1 }, { value: 1 }, { value: 1 }, { value: 1 }, { value: 0 }],

        totalActions: 10,
        hotZone: "Center-6m",
        efficiency: 38
      }
    }
  };

  const mockDisciplineData = {
    activeSuspensions: 1,
    suspensions: [
    {
      id: "s1",
      playerNumber: 9,
      playerName: "Youssef Ali",
      teamCode: "EGY",
      remainingTime: 45,
      playerAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d5eb7903-1763292941349.png",
      playerAvatarAlt: "Egyptian left back Youssef Ali serving suspension on bench in red jersey"
    }],

    allSanctions: [
    {
      id: "san1",
      type: "two-minute",
      team: "A",
      teamCode: "EGY",
      playerNumber: 9,
      playerName: "Youssef Ali",
      reason: "Defensive foul on fast break",
      timestamp: 1620
    },
    {
      id: "san2",
      type: "yellow-card",
      team: "B",
      teamCode: "TUN",
      playerNumber: 11,
      playerName: "Ferjani Sassi",
      reason: "Unsportsmanlike conduct",
      timestamp: 1450
    },
    {
      id: "san3",
      type: "two-minute",
      team: "B",
      teamCode: "TUN",
      playerNumber: 13,
      playerName: "Naim Sliti",
      reason: "Holding opponent",
      timestamp: 1200
    },
    {
      id: "san4",
      type: "yellow-card",
      team: "A",
      teamCode: "EGY",
      playerNumber: 14,
      playerName: "Hassan Ahmed",
      reason: "Protest against referee decision",
      timestamp: 980
    }],

    teamACode: "EGY",
    teamBCode: "TUN",
    teamAStats: {
      yellow: 1,
      twoMinute: 1,
      red: 0
    },
    teamBStats: {
      yellow: 1,
      twoMinute: 1,
      red: 0
    }
  };

  const mockGoalkeeperData = [
  {
    id: "gk1",
    number: 1,
    name: "Mohamed Ibrahim",
    team: "A",
    teamCode: "EGY",
    saves: 12,
    goalsAgainst: 15,
    shotsAgainst: 27,
    penaltySaves: 2,
    fastBreakSaves: 3,
    isActive: true,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_163efadcf-1768725631173.png",
    avatarAlt: "Egyptian goalkeeper Mohamed Ibrahim making save with outstretched arms in red jersey number one"
  },
  {
    id: "gk2",
    number: 1,
    name: "Aymen Ben Salah",
    team: "B",
    teamCode: "TUN",
    saves: 10,
    goalsAgainst: 18,
    shotsAgainst: 28,
    penaltySaves: 1,
    fastBreakSaves: 2,
    isActive: true,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d91e6e7c-1764678800613.png",
    avatarAlt: "Tunisian goalkeeper Aymen Ben Salah diving to make save in white team uniform number one"
  }];


  const mockLiveMatches = [
  {
    id: "match-001",
    teamA: "EGY",
    teamB: "TUN",
    scoreA: 18,
    scoreB: 15
  }];


  useEffect(() => {
    document.title = "Live Match Dashboard - HandballTracker";
  }, []);

  const viewOptions = [
  { value: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { value: 'timeline', label: 'Timeline', icon: 'Clock' },
  { value: 'heatmap', label: 'Heat Map', icon: 'Map' },
  { value: 'discipline', label: 'Discipline', icon: 'AlertTriangle' },
  { value: 'goalkeepers', label: 'Goalkeepers', icon: 'Shield' }];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <LiveMatchStatusBar liveMatches={mockLiveMatches} />
      <div className="pt-[112px] lg:pt-[112px]">
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 md:mb-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ArrowLeft"
                  onClick={() => navigate('/tournament-dashboard')}>

                  Back
                </Button>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                  Live Match Dashboard
                </h1>
              </div>
              <TournamentContextHeader />
            </div>
            <div className="flex items-center gap-3">
              <UserRoleIndicator
                userName="Admin User"
                userRole="super-admin"
                userInitials="AU" />

            </div>
          </div>

          {/* View Selector */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            {viewOptions?.map((option) =>
            <button
              key={option?.value}
              onClick={() => setActiveView(option?.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
              activeView === option?.value ?
              'bg-primary text-primary-foreground' :
              'bg-card text-muted-foreground hover:bg-muted'}`
              }>

                <Icon name={option?.icon} size={16} />
                {option?.label}
              </button>
            )}
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {/* Scoreboard - Always Visible */}
            <LiveScoreboard matchData={mockMatchData} />

            {/* Overview View */}
            {activeView === 'overview' &&
            <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TeamLineupPanel teamData={mockTeamAData} teamSide="A" />
                  <TeamLineupPanel teamData={mockTeamBData} teamSide="B" />
                </div>
                <RealTimeStatsPanel statsData={mockStatsData} />
              </>
            }

            {/* Timeline View */}
            {activeView === 'timeline' &&
            <EventTimeline events={mockEvents} />
            }

            {/* Heat Map View */}
            {activeView === 'heatmap' &&
            <HeatMapPanel heatMapData={mockHeatMapData} />
            }

            {/* Discipline View */}
            {activeView === 'discipline' &&
            <DisciplineTracker disciplineData={mockDisciplineData} />
            }

            {/* Goalkeepers View */}
            {activeView === 'goalkeepers' &&
            <GoalkeeperPerformancePanel goalkeeperData={mockGoalkeeperData} />
            }
          </div>

          {/* Quick Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="outline"
              iconName="BarChart3"
              onClick={() => navigate('/analytics-dashboard')}>

              View Analytics
            </Button>
            <Button
              variant="outline"
              iconName="Download"
              onClick={() => console.log('Export match data')}>

              Export Data
            </Button>
            <Button
              variant="outline"
              iconName="Share2"
              onClick={() => console.log('Share match')}>

              Share Match
            </Button>
          </div>
        </div>
      </div>
      <QuickActionToolbar userRole="super-admin" />
    </div>);

};

export default LiveMatchDashboard;