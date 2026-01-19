import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import UserRoleIndicator from '../../components/ui/UserRoleIndicator';
import LiveMatchStatusBar from '../../components/ui/LiveMatchStatusBar';
import TournamentContextHeader from '../../components/ui/TournamentContextHeader';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import MatchHeader from './components/MatchHeader';
import ScoreBoard from './components/ScoreBoard';
import EventCaptureButtons from './components/EventCaptureButtons';
import ActiveLineup from './components/ActiveLineup';
import EventHistory from './components/EventHistory';
import QuickActions from './components/QuickActions';
import CourtZoneSelector from './components/CourtZoneSelector';
import PlayerSelector from './components/PlayerSelector';

const LiveDataEntryPanel = () => {
  const [matchClock, setMatchClock] = useState(0);
  const [currentPeriod, setCurrentPeriod] = useState('first-half');
  const [matchStatus, setMatchStatus] = useState('live');
  const [scoreA, setScoreA] = useState(12);
  const [scoreB, setScoreB] = useState(15);
  const [events, setEvents] = useState([]);
  const [eventHistory, setEventHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suspendedPlayers, setSuspendedPlayers] = useState([]);
  const [activeTeam, setActiveTeam] = useState('teamA');
  const [showZoneSelector, setShowZoneSelector] = useState(false);
  const [showPlayerSelector, setShowPlayerSelector] = useState(false);
  const [pendingEvent, setPendingEvent] = useState(null);

  const matchData = {
    matchNumber: "M24",
    venue: "Cairo Sports Arena",
    date: "2026-01-18",
    time: "19:00"
  };

  const teamA = {
    name: "Egypt",
    code: "EGY",
    flag: "https://images.unsplash.com/photo-1678371839264-8fdb3c514ed8",
    flagAlt: "Egyptian flag with red white and black horizontal stripes and golden eagle emblem in center"
  };

  const teamB = {
    name: "Tunisia",
    code: "TUN",
    flag: "https://images.unsplash.com/photo-1663429311243-095fe985a3f4",
    flagAlt: "Tunisian flag with red background and white circle containing red crescent and star"
  };

  const teamAPlayers = [
  { id: 'p1', number: 1, name: "Ahmed Hassan", position: "GK", onCourt: true, goals: 0 },
  { id: 'p2', number: 7, name: "Mohamed Ali", position: "LW", onCourt: true, goals: 3 },
  { id: 'p3', number: 9, name: "Karim Fathi", position: "CB", onCourt: true, goals: 4 },
  { id: 'p4', number: 11, name: "Omar Youssef", position: "RB", onCourt: true, goals: 2 },
  { id: 'p5', number: 13, name: "Mahmoud Samir", position: "P", onCourt: true, goals: 2 },
  { id: 'p6', number: 15, name: "Tarek Ibrahim", position: "LB", onCourt: true, goals: 1 },
  { id: 'p7', number: 17, name: "Youssef Khaled", position: "RW", onCourt: true, goals: 0 },
  { id: 'p8', number: 3, name: "Hassan Ahmed", position: "GK", onCourt: false, goals: 0 },
  { id: 'p9', number: 5, name: "Ali Mohamed", position: "CB", onCourt: false, goals: 0 }];


  const teamBPlayers = [
  { id: 'p10', number: 12, name: "Amine Ben Ali", position: "GK", onCourt: true, goals: 0 },
  { id: 'p11', number: 8, name: "Yassine Msakni", position: "LW", onCourt: true, goals: 4 },
  { id: 'p12', number: 10, name: "Hamza Rafia", position: "CB", onCourt: true, goals: 5 },
  { id: 'p13', number: 14, name: "Anis Slimane", position: "RB", onCourt: true, goals: 3 },
  { id: 'p14', number: 16, name: "Seifeddine Jaziri", position: "P", onCourt: true, goals: 2 },
  { id: 'p15', number: 18, name: "Ferjani Sassi", position: "LB", onCourt: true, goals: 1 },
  { id: 'p16', number: 20, name: "Naim Sliti", position: "RW", onCourt: true, goals: 0 },
  { id: 'p17', number: 2, name: "Mouez Hassen", position: "GK", onCourt: false, goals: 0 },
  { id: 'p18', number: 4, name: "Dylan Bronn", position: "CB", onCourt: false, goals: 0 }];


  const liveMatches = [
  { id: 'M24', teamA: 'EGY', teamB: 'TUN', scoreA: 12, scoreB: 15 },
  { id: 'M25', teamA: 'ALG', teamB: 'MAR', scoreA: 18, scoreB: 16 }];


  useEffect(() => {
    let interval;
    if (matchStatus === 'live') {
      interval = setInterval(() => {
        setMatchClock((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [matchStatus]);

  const handleEventCapture = (event) => {
    setPendingEvent(event);
    setShowPlayerSelector(true);
  };

  const handlePlayerSelect = (player) => {
    setShowPlayerSelector(false);
    if (pendingEvent?.type === 'goal' || pendingEvent?.type === 'shot') {
      setShowZoneSelector(true);
    } else {
      finalizeEvent(player, null);
    }
  };

  const handleZoneSelect = (zone) => {
    setShowZoneSelector(false);
    const selectedPlayer = teamAPlayers?.find((p) => p?.onCourt) || teamBPlayers?.find((p) => p?.onCourt);
    finalizeEvent(selectedPlayer, zone);
  };

  const finalizeEvent = (player, zone) => {
    const newEvent = {
      id: `event-${Date.now()}`,
      ...pendingEvent,
      player: player,
      zone: zone,
      timestamp: matchClock,
      period: currentPeriod,
      team: activeTeam === 'teamA' ? teamA?.code : teamB?.code
    };

    const newEvents = [...events, newEvent];
    setEvents(newEvents);
    setEventHistory(newEvents);
    setHistoryIndex(newEvents?.length - 1);

    if (pendingEvent?.type === 'goal') {
      if (activeTeam === 'teamA') {
        setScoreA((prev) => prev + 1);
      } else {
        setScoreB((prev) => prev + 1);
      }
    }

    if (pendingEvent?.id?.includes('suspension')) {
      setSuspendedPlayers((prev) => [...prev, player?.id]);
      setTimeout(() => {
        setSuspendedPlayers((prev) => prev?.filter((id) => id !== player?.id));
      }, 120000);
    }

    setPendingEvent(null);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setEvents(eventHistory?.slice(0, historyIndex));
    }
  };

  const handleRedo = () => {
    if (historyIndex < eventHistory?.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setEvents(eventHistory?.slice(0, historyIndex + 2));
    }
  };

  const handleQuickAction = (actionId) => {
    switch (actionId) {
      case 'start-period':setMatchStatus('live');
        break;
      case 'pause-match':setMatchStatus('paused');
        break;
      case 'resume-match':setMatchStatus('live');
        break;
      case 'end-period':setMatchStatus('halftime');
        break;
      default:
        console.log(`Action: ${actionId}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="fixed top-16 right-6 z-[1005] hidden lg:flex items-center gap-4">
        <TournamentContextHeader
          tournamentName="African Handball Championship 2026"
          tournamentStage="Group Stage - Round 3" />

        <UserRoleIndicator
          userName="Sarah Johnson"
          userRole="match-statistician"
          userInitials="SJ" />

      </div>
      <LiveMatchStatusBar liveMatches={liveMatches} />
      <main className="pt-32 lg:pt-28 pb-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-[1920px] mx-auto space-y-4 md:space-y-6">
          <MatchHeader
            matchData={matchData}
            currentPeriod={currentPeriod}
            matchClock={matchClock} />


          <ScoreBoard
            teamA={teamA}
            teamB={teamB}
            scoreA={scoreA}
            scoreB={scoreB} />


          <QuickActions
            onAction={handleQuickAction}
            matchStatus={matchStatus} />


          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <EventCaptureButtons
                onEventCapture={handleEventCapture}
                activeTeam={activeTeam} />

            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <button
                  onClick={() => setActiveTeam('teamA')}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-smooth ${
                  activeTeam === 'teamA' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`
                  }>

                  {teamA?.code}
                </button>
                <button
                  onClick={() => setActiveTeam('teamB')}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-smooth ${
                  activeTeam === 'teamB' ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`
                  }>

                  {teamB?.code}
                </button>
              </div>

              <ActiveLineup
                teamName={activeTeam === 'teamA' ? teamA?.name : teamB?.name}
                players={activeTeam === 'teamA' ? teamAPlayers : teamBPlayers}
                suspendedPlayers={suspendedPlayers} />


              <EventHistory
                events={events}
                onUndo={handleUndo}
                onRedo={handleRedo}
                canUndo={historyIndex > 0}
                canRedo={historyIndex < eventHistory?.length - 1} />

            </div>
          </div>
        </div>
      </main>
      <CourtZoneSelector
        isOpen={showZoneSelector}
        onClose={() => setShowZoneSelector(false)}
        onZoneSelect={handleZoneSelect}
        eventType={pendingEvent?.type} />

      <PlayerSelector
        isOpen={showPlayerSelector}
        onClose={() => setShowPlayerSelector(false)}
        onPlayerSelect={handlePlayerSelect}
        players={activeTeam === 'teamA' ? teamAPlayers : teamBPlayers}
        team={activeTeam === 'teamA' ? teamA?.name : teamB?.name} />

      <QuickActionToolbar userRole="match-statistician" />
    </div>);

};

export default LiveDataEntryPanel;