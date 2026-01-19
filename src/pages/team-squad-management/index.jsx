import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import UserRoleIndicator from '../../components/ui/UserRoleIndicator';
import TournamentContextHeader from '../../components/ui/TournamentContextHeader';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import TeamProfileCard from './components/TeamProfileCard';
import PlayerTableRow from './components/PlayerTableRow';
import PlayerTableMobile from './components/PlayerTableMobile';
import AddPlayerModal from './components/AddPlayerModal';
import BulkImportModal from './components/BulkImportModal';
import SquadSelectionPanel from './components/SquadSelectionPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const TeamSquadManagement = () => {
  const [activeTab, setActiveTab] = useState('roster');
  const [isAddPlayerModalOpen, setIsAddPlayerModalOpen] = useState(false);
  const [isBulkImportModalOpen, setIsBulkImportModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState('');

  const teamData = {
    name: "Egypt National Team",
    country: "Egypt",
    flag: "https://images.unsplash.com/photo-1678371839264-8fdb3c514ed8",
    flagAlt: "Egyptian flag with red white and black horizontal stripes and golden eagle emblem in center",
    registrationDate: "15 Dec 2025",
    squadSize: 18,
    group: "Group A",
    status: "Active",
    staff: [
    {
      id: 1,
      name: "Ahmed Hassan",
      role: "Head Coach",
      photo: "https://img.rocket.new/generatedImages/rocket_gen_img_195b11aea-1763295573063.png",
      photoAlt: "Professional headshot of middle-aged Egyptian man with short black hair wearing navy blue coaching jacket"
    },
    {
      id: 2,
      name: "Mohamed Salah",
      role: "Assistant Coach",
      photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d1241b0e-1763293059016.png",
      photoAlt: "Professional headshot of Egyptian man with beard wearing red coaching polo shirt"
    },
    {
      id: 3,
      name: "Fatima El-Sayed",
      role: "Team Doctor",
      photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1eb1ff2c6-1763296593478.png",
      photoAlt: "Professional headshot of Egyptian woman with hijab wearing white medical coat"
    }]

  };

  const [players, setPlayers] = useState([
  {
    id: "EGY001",
    name: "Karim Hendawy",
    jerseyNumber: 1,
    position: "Goalkeeper",
    age: 28,
    height: 195,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d5eb7903-1763292941349.png",
    photoAlt: "Athletic Egyptian goalkeeper with short dark hair in red and white team jersey number 1"
  },
  {
    id: "EGY002",
    name: "Ali Zein",
    jerseyNumber: 7,
    position: "Left Wing",
    age: 25,
    height: 182,
    dominantHand: "Left",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1e609d5f7-1765216937407.png",
    photoAlt: "Professional handball player with athletic build wearing red team jersey number 7"
  },
  {
    id: "EGY003",
    name: "Omar Yahia",
    jerseyNumber: 10,
    position: "Center Back",
    age: 27,
    height: 188,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_110aa2239-1768155838748.png",
    photoAlt: "Muscular handball center back player with determined expression in white team jersey number 10"
  },
  {
    id: "EGY004",
    name: "Youssef Belal",
    jerseyNumber: 9,
    position: "Right Wing",
    age: 24,
    height: 180,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce0f6089-1766835365985.png",
    photoAlt: "Agile handball wing player with short hair wearing red jersey number 9"
  },
  {
    id: "EGY005",
    name: "Ahmed Hesham",
    jerseyNumber: 5,
    position: "Left Back",
    age: 26,
    height: 186,
    dominantHand: "Left",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_141b04a6d-1766835364024.png",
    photoAlt: "Strong handball back player with athletic physique in white jersey number 5"
  },
  {
    id: "EGY006",
    name: "Mohamed Sanad",
    jerseyNumber: 8,
    position: "Right Back",
    age: 29,
    height: 190,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_127780e13-1765216934878.png",
    photoAlt: "Experienced handball player with beard wearing red team jersey number 8"
  },
  {
    id: "EGY007",
    name: "Ibrahim Mostafa",
    jerseyNumber: 6,
    position: "Pivot",
    age: 30,
    height: 198,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_141b04a6d-1766835364024.png",
    photoAlt: "Tall powerful pivot player with muscular build in white jersey number 6"
  },
  {
    id: "EGY008",
    name: "Hassan El-Tayeb",
    jerseyNumber: 12,
    position: "Goalkeeper",
    age: 26,
    height: 192,
    dominantHand: "Right",
    photo: "https://images.unsplash.com/photo-1726070740795-b481a8b3a3fd",
    photoAlt: "Young goalkeeper with focused expression wearing red goalkeeper jersey number 12"
  },
  {
    id: "EGY009",
    name: "Mahmoud Fathi",
    jerseyNumber: 11,
    position: "Left Wing",
    age: 23,
    height: 178,
    dominantHand: "Left",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d75ab8b5-1765205204346.png",
    photoAlt: "Fast wing player with athletic build in white team jersey number 11"
  },
  {
    id: "EGY010",
    name: "Tarek Ramadan",
    jerseyNumber: 13,
    position: "Center Back",
    age: 28,
    height: 189,
    dominantHand: "Right",
    photo: "https://images.unsplash.com/photo-1662301975214-f8fa13112a6e",
    photoAlt: "Experienced center back with strong presence wearing red jersey number 13"
  },
  {
    id: "EGY011",
    name: "Amr Gharib",
    jerseyNumber: 14,
    position: "Right Wing",
    age: 25,
    height: 181,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a3af4710-1768725626338.png",
    photoAlt: "Dynamic wing player with short hair in white jersey number 14"
  },
  {
    id: "EGY012",
    name: "Khaled Walid",
    jerseyNumber: 15,
    position: "Left Back",
    age: 27,
    height: 187,
    dominantHand: "Left",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_191f5e475-1767988783480.png",
    photoAlt: "Powerful back player with athletic physique wearing red jersey number 15"
  },
  {
    id: "EGY013",
    name: "Sherif Hazem",
    jerseyNumber: 16,
    position: "Right Back",
    age: 29,
    height: 191,
    dominantHand: "Right",
    photo: "https://images.unsplash.com/photo-1710806586847-fa97c22bbf6e",
    photoAlt: "Veteran back player with commanding presence in white jersey number 16"
  },
  {
    id: "EGY014",
    name: "Hossam Ashour",
    jerseyNumber: 17,
    position: "Pivot",
    age: 31,
    height: 199,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1721347f1-1768155839390.png",
    photoAlt: "Tall experienced pivot with strong build wearing red jersey number 17"
  },
  {
    id: "EGY015",
    name: "Eslam Hatem",
    jerseyNumber: 18,
    position: "Center Back",
    age: 24,
    height: 185,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1b84291b1-1767303352674.png",
    photoAlt: "Young center back player with determined look in white jersey number 18"
  },
  {
    id: "EGY016",
    name: "Ziad Tamer",
    jerseyNumber: 19,
    position: "Left Wing",
    age: 22,
    height: 179,
    dominantHand: "Left",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1f4887763-1768725626374.png",
    photoAlt: "Agile young wing player with athletic build wearing red jersey number 19"
  },
  {
    id: "EGY017",
    name: "Nour Adel",
    jerseyNumber: 20,
    position: "Right Wing",
    age: 26,
    height: 183,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_18004238f-1768725633676.png",
    photoAlt: "Fast wing player with focused expression in white jersey number 20"
  },
  {
    id: "EGY018",
    name: "Samy Magdy",
    jerseyNumber: 21,
    position: "Pivot",
    age: 28,
    height: 197,
    dominantHand: "Right",
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_106374e12-1768725626291.png",
    photoAlt: "Strong pivot player with muscular physique wearing red jersey number 21"
  }]
  );

  const positionOptions = [
  { value: '', label: 'All Positions' },
  { value: 'Goalkeeper', label: 'Goalkeeper' },
  { value: 'Left Wing', label: 'Left Wing' },
  { value: 'Right Wing', label: 'Right Wing' },
  { value: 'Left Back', label: 'Left Back' },
  { value: 'Right Back', label: 'Right Back' },
  { value: 'Center Back', label: 'Center Back' },
  { value: 'Pivot', label: 'Pivot' }];


  const handleAddPlayer = (newPlayer) => {
    const player = {
      id: `EGY${String(players?.length + 1)?.padStart(3, '0')}`,
      ...newPlayer,
      jerseyNumber: parseInt(newPlayer?.jerseyNumber),
      age: parseInt(newPlayer?.age),
      height: parseInt(newPlayer?.height),
      photo: "https://randomuser.me/api/portraits/men/50.jpg",
      photoAlt: `Professional handball player wearing team jersey number ${newPlayer?.jerseyNumber} in ${newPlayer?.position} position`
    };
    setPlayers([...players, player]);
    setIsAddPlayerModalOpen(false);
  };

  const handleBulkImport = (file) => {
    console.log('Importing file:', file?.name);
    setIsBulkImportModalOpen(false);
  };

  const handleEditPlayer = (player) => {
    console.log('Editing player:', player);
  };

  const handleDeletePlayer = (playerId) => {
    if (window.confirm('Are you sure you want to remove this player from the squad?')) {
      setPlayers(players?.filter((p) => p?.id !== playerId));
    }
  };

  const handleSavePlayer = (editedPlayer) => {
    setPlayers(players?.map((p) => p?.id === editedPlayer?.id ? editedPlayer : p));
  };

  const handleSaveSquad = (squadData) => {
    console.log('Saving squad:', squadData);
    alert('Match squad saved successfully!');
  };

  const filteredPlayers = players?.filter((player) => {
    const matchesSearch = player?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    player?.id?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesPosition = !positionFilter || player?.position === positionFilter;
    return matchesSearch && matchesPosition;
  });

  const existingJerseyNumbers = players?.map((p) => p?.jerseyNumber);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 lg:pt-20">
        <div className="bg-card border-b border-border">
          <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-3 md:py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <TournamentContextHeader />
              <UserRoleIndicator
                userName="Competition Admin"
                userRole="competition-admin"
                userInitials="CA" />

            </div>
          </div>
        </div>

        <main className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          <div className="mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2">
              Team Squad Management
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Manage player rosters, squad selections, and team profiles
            </p>
          </div>

          <div className="space-y-6 md:space-y-8">
            <TeamProfileCard team={teamData} onEdit={() => console.log('Edit team')} />

            <div className="bg-card rounded-lg shadow-elevation-md">
              <div className="border-b border-border p-4 md:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-2 overflow-x-auto">
                    <button
                      onClick={() => setActiveTab('roster')}
                      className={`px-4 py-2 rounded-md text-sm md:text-base font-medium transition-smooth whitespace-nowrap ${
                      activeTab === 'roster' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                      }>

                      <Icon name="Users" size={18} className="inline-block mr-2" />
                      Full Roster
                    </button>
                    <button
                      onClick={() => setActiveTab('squad')}
                      className={`px-4 py-2 rounded-md text-sm md:text-base font-medium transition-smooth whitespace-nowrap ${
                      activeTab === 'squad' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                      }>

                      <Icon name="Clipboard" size={18} className="inline-block mr-2" />
                      Match Squad
                    </button>
                  </div>

                  {activeTab === 'roster' &&
                  <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                      variant="outline"
                      onClick={() => setIsBulkImportModalOpen(true)}
                      iconName="Upload"
                      iconPosition="left">

                        Bulk Import
                      </Button>
                      <Button
                      variant="default"
                      onClick={() => setIsAddPlayerModalOpen(true)}
                      iconName="Plus"
                      iconPosition="left">

                        Add Player
                      </Button>
                    </div>
                  }
                </div>
              </div>

              {activeTab === 'roster' &&
              <div className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row gap-3 mb-4 md:mb-6">
                    <div className="flex-1">
                      <div className="relative">
                        <Icon
                        name="Search"
                        size={20}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                        type="text"
                        placeholder="Search by name or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e?.target?.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />

                      </div>
                    </div>
                    <div className="w-full md:w-64">
                      <Select
                      placeholder="Filter by position"
                      options={positionOptions}
                      value={positionFilter}
                      onChange={setPositionFilter} />

                    </div>
                  </div>

                  <div className="hidden lg:block overflow-x-auto scrollbar-custom">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Player
                          </th>
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Jersey
                          </th>
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Position
                          </th>
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Age
                          </th>
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Height
                          </th>
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Hand
                          </th>
                          <th className="text-left p-3 md:p-4 text-sm font-semibold text-muted-foreground">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPlayers?.map((player) =>
                      <PlayerTableRow
                        key={player?.id}
                        player={player}
                        onEdit={handleEditPlayer}
                        onDelete={handleDeletePlayer}
                        onSave={handleSavePlayer} />

                      )}
                      </tbody>
                    </table>
                  </div>

                  <div className="lg:hidden">
                    <PlayerTableMobile
                    players={filteredPlayers}
                    onEdit={handleEditPlayer}
                    onDelete={handleDeletePlayer} />

                  </div>

                  {filteredPlayers?.length === 0 &&
                <div className="text-center py-12">
                      <Icon name="Users" size={48} className="mx-auto mb-4 text-muted-foreground" />
                      <p className="text-base md:text-lg text-muted-foreground">
                        No players found matching your criteria
                      </p>
                    </div>
                }
                </div>
              }

              {activeTab === 'squad' &&
              <div className="p-4 md:p-6">
                  <SquadSelectionPanel
                  players={players}
                  onSaveSquad={handleSaveSquad} />

                </div>
              }
            </div>
          </div>
        </main>
      </div>
      <AddPlayerModal
        isOpen={isAddPlayerModalOpen}
        onClose={() => setIsAddPlayerModalOpen(false)}
        onAdd={handleAddPlayer}
        existingJerseyNumbers={existingJerseyNumbers} />

      <BulkImportModal
        isOpen={isBulkImportModalOpen}
        onClose={() => setIsBulkImportModalOpen(false)}
        onImport={handleBulkImport} />

      <QuickActionToolbar userRole="competition-admin" />
    </div>);

};

export default TeamSquadManagement;