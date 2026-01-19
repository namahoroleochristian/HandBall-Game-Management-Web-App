import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import UserRoleIndicator from '../../components/ui/UserRoleIndicator';
import LiveMatchStatusBar from '../../components/ui/LiveMatchStatusBar';
import TournamentContextHeader from '../../components/ui/TournamentContextHeader';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import MetricCard from './components/MetricCard';
import TopScorersTable from './components/TopScorersTable';
import GoalkeeperRankings from './components/GoalkeeperRankings';
import HeatMapVisualization from './components/HeatMapVisualization';
import TeamComparisonChart from './components/TeamComparisonChart';
import MatchTrendAnalysis from './components/MatchTrendAnalysis';
import AdvancedMetricsPanel from './components/AdvancedMetricsPanel';
import FilterPanel from './components/FilterPanel';
import ReportBuilder from './components/ReportBuilder';

const AnalyticsDashboard = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    stage: 'all',
    team: 'all',
    category: 'all'
  });

  const liveMatches = [
  { id: 1, teamA: 'EGY', teamB: 'TUN', scoreA: 24, scoreB: 22 },
  { id: 2, teamA: 'ALG', teamB: 'MAR', scoreA: 18, scoreB: 20 }];


  const tournamentMetrics = [
  {
    title: 'Total Goals',
    value: '1,247',
    change: '+12.5%',
    changeType: 'positive',
    icon: 'Target',
    iconColor: 'var(--color-primary)',
    description: 'vs last tournament'
  },
  {
    title: 'Avg Goals/Match',
    value: '52.8',
    change: '+3.2',
    changeType: 'positive',
    icon: 'TrendingUp',
    iconColor: 'var(--color-success)',
    description: 'tournament average'
  },
  {
    title: 'Total Matches',
    value: '48',
    change: '12 remaining',
    changeType: 'neutral',
    icon: 'Calendar',
    iconColor: 'var(--color-accent)',
    description: 'in tournament'
  },
  {
    title: 'Avg Efficiency',
    value: '64.3%',
    change: '+5.8%',
    changeType: 'positive',
    icon: 'Activity',
    iconColor: 'var(--color-secondary)',
    description: 'shooting accuracy'
  }];


  const topScorers = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    number: 10,
    team: 'EGY',
    goals: 48,
    assists: 22,
    efficiency: 68,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e609d5f7-1765216937407.png",
    avatarAlt: 'Professional handball player Ahmed Hassan in Egyptian national team jersey number 10 with determined expression'
  },
  {
    id: 2,
    name: 'Mohamed Saad',
    number: 7,
    team: 'TUN',
    goals: 45,
    assists: 18,
    efficiency: 65,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_167c74701-1768725628080.png",
    avatarAlt: 'Tunisian handball player Mohamed Saad wearing number 7 jersey with focused game face'
  },
  {
    id: 3,
    name: 'Karim Benzema',
    number: 9,
    team: 'ALG',
    goals: 42,
    assists: 25,
    efficiency: 71,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_122718f33-1766213340377.png",
    avatarAlt: 'Algerian team captain Karim Benzema in number 9 jersey with athletic build'
  },
  {
    id: 4,
    name: 'Youssef Ibrahim',
    number: 15,
    team: 'MAR',
    goals: 38,
    assists: 20,
    efficiency: 62,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e5cc5168-1768725626824.png",
    avatarAlt: 'Moroccan handball star Youssef Ibrahim wearing number 15 with competitive stance'
  },
  {
    id: 5,
    name: 'Carlos Silva',
    number: 11,
    team: 'ANG',
    goals: 36,
    assists: 16,
    efficiency: 59,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_122718f33-1766213340377.png",
    avatarAlt: 'Angolan player Carlos Silva in number 11 jersey with powerful athletic presence'
  }];


  const topGoalkeepers = [
  {
    id: 1,
    name: 'Ibrahim Khalil',
    team: 'Egypt',
    saves: 142,
    savePercentage: 42.5,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10ba9aaf2-1768290286235.png",
    avatarAlt: 'Egyptian goalkeeper Ibrahim Khalil in protective gear with intense focused expression'
  },
  {
    id: 2,
    name: 'Amine Bannour',
    team: 'Tunisia',
    saves: 138,
    savePercentage: 41.2,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_158bf29cf-1765242649178.png",
    avatarAlt: 'Tunisian goalkeeper Amine Bannour in ready position with athletic goalkeeper stance'
  },
  {
    id: 3,
    name: 'Mehdi Zaher',
    team: 'Algeria',
    saves: 135,
    savePercentage: 40.8,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12df4bce5-1768725629021.png",
    avatarAlt: 'Algerian goalkeeper Mehdi Zaher wearing protective helmet with determined look'
  },
  {
    id: 4,
    name: 'Hassan Amrani',
    team: 'Morocco',
    saves: 128,
    savePercentage: 39.5,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_130dda19f-1767436625896.png",
    avatarAlt: 'Moroccan goalkeeper Hassan Amrani in action-ready defensive position'
  }];


  const heatMapData = {
    leftWing: 75,
    leftBack: 82,
    centerBack: 88,
    rightBack: 79,
    rightWing: 72,
    pivot: 65,
    sevenMeter: 58
  };

  const teamComparisonData = [
  { team: 'EGY', goals: 156 },
  { team: 'TUN', goals: 148 },
  { team: 'ALG', goals: 142 },
  { team: 'MAR', goals: 138 },
  { team: 'ANG', goals: 125 },
  { team: 'CGO', goals: 118 }];


  const matchTrendData = [
  { match: 'M1', goals: 48, efficiency: 62 },
  { match: 'M2', goals: 52, efficiency: 65 },
  { match: 'M3', goals: 55, efficiency: 68 },
  { match: 'M4', goals: 51, efficiency: 64 },
  { match: 'M5', goals: 58, efficiency: 71 },
  { match: 'M6', goals: 54, efficiency: 67 }];


  const advancedMetrics = {
    possessionEfficiency: 68.5,
    possessionEfficiencyAvg: 62.3,
    fastBreakSuccess: 72.8,
    fastBreakSuccessAvg: 68.5,
    powerPlayPerformance: 65.2,
    powerPlayPerformanceAvg: 61.8,
    defensivePressure: 8.4,
    defensivePressureAvg: 7.2
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', filters);
  };

  const handleResetFilters = () => {
    setFilters({ stage: 'all', team: 'all', category: 'all' });
  };

  const handlePlayerClick = (playerId) => {
    console.log('Navigate to player profile:', playerId);
  };

  const handleGoalkeeperClick = (goalkeeperId) => {
    console.log('Navigate to goalkeeper profile:', goalkeeperId);
  };

  const handleGenerateReport = (reportConfig) => {
    console.log('Generating report with config:', reportConfig);
    alert(`Report generation started!\nFormat: ${reportConfig?.format?.toUpperCase()}\nSections: ${Object.keys(reportConfig?.sections)?.filter((k) => reportConfig?.sections?.[k])?.length}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <LiveMatchStatusBar liveMatches={liveMatches} />
      <div className="pt-16 lg:pt-28">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex items-center justify-between mb-6 md:mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Analytics Dashboard
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Comprehensive tournament analytics and performance insights
              </p>
            </div>
            <div className="flex items-center gap-3 md:gap-4">
              <TournamentContextHeader />
              <UserRoleIndicator
                userName="Analytics Admin"
                userRole="analyst"
                userInitials="AA" />

            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyFilters={handleApplyFilters}
              onResetFilters={handleResetFilters} />


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {tournamentMetrics?.map((metric, index) =>
              <MetricCard key={index} {...metric} />
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <TopScorersTable
                scorers={topScorers}
                onPlayerClick={handlePlayerClick} />

              <GoalkeeperRankings
                goalkeepers={topGoalkeepers}
                onGoalkeeperClick={handleGoalkeeperClick} />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <HeatMapVisualization
                data={heatMapData}
                title="Shot Distribution Heat Map" />

              <AdvancedMetricsPanel metrics={advancedMetrics} />
            </div>

            <TeamComparisonChart
              data={teamComparisonData}
              title="Team Goals Comparison"
              metric="goals" />


            <MatchTrendAnalysis
              data={matchTrendData}
              title="Tournament Performance Trends" />


            <ReportBuilder onGenerateReport={handleGenerateReport} />
          </div>
        </div>
      </div>
      <QuickActionToolbar userRole="analyst" />
    </div>);

};

export default AnalyticsDashboard;