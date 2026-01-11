
import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  LayoutDashboard, Users, UserCheck, Mic, ShieldCheck, 
  Store, Coins, Image as ImageIcon, Hash, Gamepad2, 
  History, CreditCard, Award, HelpCircle, FileText, 
  UsersRound, Settings, LogOut, Search, Bell, 
  ChevronRight, MoreVertical, TrendingUp, Users as UsersIcon,
  Video, Swords, Radio, Heart, MessageSquare, Share2
} from 'lucide-react';

// --- Types & Interfaces ---
interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

// --- Components ---

// Tooltip component for interactive elements
// Fix: Added optional children to satisfy compiler checks in complex JSX maps
const Tooltip = ({ text, children }: { text: string; children?: React.ReactNode }) => (
  <div className="tooltip-container">
    {children}
    <div className="tooltip">{text}</div>
  </div>
);

// Sidebar navigation item
const SidebarItem: React.FC<{ item: NavItem; active: boolean; onClick: () => void }> = ({ item, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center px-6 py-3 transition-all duration-200 group ${active ? 'active-menu' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
  >
    <span className={`${active ? 'text-pink-500' : 'text-slate-500 group-hover:text-slate-300'} mr-4`}>
      {item.icon}
    </span>
    <span className="text-sm font-medium">{item.label}</span>
  </button>
);

// Dashboard metric card
const StatCard = ({ title, value, change, icon, color }: { title: string; value: string; change: string; icon: React.ReactNode; color: string }) => (
  <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:shadow-lg hover:shadow-slate-900/50 transition-all cursor-pointer">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500`}>
        {icon}
      </div>
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
        {change}
      </span>
    </div>
    <div>
      <h3 className="text-slate-400 text-sm mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

// Interactive world map with informative tooltips
const WorldMapWithTooltips = () => {
  // Enhanced markers with specific country data and streaming stats
  const markers = [
    { id: 1, x: '22%', y: '38%', country: 'USA', active: 14205, label: 'North America' },
    { id: 2, x: '78%', y: '48%', country: 'Thailand', active: 83840, label: 'Southeast Asia' },
    { id: 3, x: '52%', y: '32%', country: 'United Kingdom', active: 9510, label: 'Europe' },
    { id: 4, x: '84%', y: '68%', country: 'Australia', active: 4215, label: 'Oceania' },
    { id: 5, x: '32%', y: '72%', country: 'Brazil', active: 18940, label: 'South America' },
    { id: 6, x: '72%', y: '35%', country: 'China', active: 125600, label: 'East Asia' },
    { id: 7, x: '55%', y: '60%', country: 'South Africa', active: 3120, label: 'Africa' },
    { id: 8, x: '65%', y: '42%', country: 'India', active: 45600, label: 'South Asia' },
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold flex items-center">
          <Radio className="w-5 h-5 mr-2 text-pink-500 animate-pulse" />
          Global Live Traffic Distribution
        </h3>
        <div className="flex space-x-2">
          <div className="flex items-center text-[10px] text-slate-400">
            <span className="w-2 h-2 rounded-full bg-pink-500 mr-1"></span> High Traffic
          </div>
        </div>
      </div>
      <div className="relative w-full aspect-[2/1] bg-slate-900/40 rounded-xl overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1589519160732-57fc498494f8?q=80&w=2070&auto=format&fit=crop" 
          alt="World Map" 
          className="w-full h-full object-cover opacity-10 filter grayscale brightness-150"
        />
        {/* Overlay a subtle grid pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        {markers.map((marker) => (
          <div 
            key={marker.id}
            className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: marker.x, top: marker.y }}
          >
            {/* 
              Tooltip now explicitly shows: 
              Country Name: [Stream Count] active streams
            */}
            <Tooltip text={`${marker.country}: ${marker.active.toLocaleString()} active streams`}>
              <div className="relative flex items-center justify-center group/marker transition-all duration-300 hover:scale-125">
                <span className="absolute inline-flex h-6 w-6 rounded-full bg-pink-500/30 opacity-75 animate-ping"></span>
                <div className="relative bg-pink-500 w-3 h-3 rounded-full border-2 border-white shadow-[0_0_15px_rgba(236,72,153,0.6)]"></div>
              </div>
            </Tooltip>
          </div>
        ))}
      </div>
      <div className="mt-4 text-xs text-slate-500 italic">
        * Hover over hotspots to view specific regional data. Real-time stats updated every 30 seconds.
      </div>
    </div>
  );
};

// Recent user data table
const UserTable = () => {
  const users = [
    { id: '1001', name: 'Alice Smith', level: 45, coins: '1.2M', status: 'Verified', avatar: 'https://i.pravatar.cc/150?u=alice' },
    { id: '1002', name: 'Bob Johnson', level: 32, coins: '450K', status: 'Pending', avatar: 'https://i.pravatar.cc/150?u=bob' },
    { id: '1003', name: 'Charlie Brown', level: 12, coins: '50K', status: 'Banned', avatar: 'https://i.pravatar.cc/150?u=charlie' },
    { id: '1004', name: 'Diana Prince', level: 89, coins: '15M', status: 'Verified', avatar: 'https://i.pravatar.cc/150?u=diana' },
  ];

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Top Active Users</h3>
        <button className="text-sm text-pink-500 hover:text-pink-400 font-medium flex items-center">
          View Detailed List <ChevronRight size={16} />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold">User Identity</th>
              <th className="px-6 py-4 font-semibold">Trust Status</th>
              <th className="px-6 py-4 font-semibold">Influence</th>
              <th className="px-6 py-4 font-semibold">Balance</th>
              <th className="px-6 py-4 text-right font-semibold">Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 flex items-center">
                  <div className="relative">
                    <img src={user.avatar} className="w-10 h-10 rounded-full mr-3 border border-slate-700" alt="" />
                    <div className="absolute bottom-0 right-3 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-medium text-white">{user.name}</div>
                    <div className="text-xs text-slate-500">ID: {user.id}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                    user.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-500' : 
                    user.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-300">
                  <div className="flex items-center space-x-1">
                    <Award className="w-3 h-3 text-amber-500" />
                    <span>Lv.{user.level}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-300 font-mono">{user.coins}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// PK Battle preview component
const PKBattlePreview = () => (
  <div className="glass-panel p-6 rounded-2xl">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-semibold flex items-center">
        <Swords className="w-5 h-5 mr-2 text-rose-500" />
        Top PK Battle
      </h3>
      <span className="text-[10px] font-black bg-rose-500 text-white px-2 py-0.5 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.5)]">LIVE NOW</span>
    </div>
    
    <div className="relative rounded-xl overflow-hidden aspect-video bg-black flex group">
      {/* Left side */}
      <div className="w-1/2 relative border-r border-white/10">
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
        <div className="absolute top-3 left-3 flex items-center space-x-1">
          <div className="bg-blue-600 px-2 py-0.5 rounded text-[10px] font-bold shadow-lg">POINTS: 1.2M</div>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center">
          <img src="https://i.pravatar.cc/50?u=1" className="w-8 h-8 rounded-full border-2 border-white shadow-lg mr-2" alt="" />
          <span className="text-xs font-bold text-white drop-shadow-md">Luna Stream</span>
        </div>
      </div>
      
      {/* VS Badge */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
        <div className="bg-white text-black font-black italic px-4 py-1.5 rounded-lg shadow-2xl border-4 border-slate-900 transform -rotate-12 scale-110 flex flex-col items-center">
          <span className="text-[10px] -mb-1 opacity-50">THE</span>
          <span className="text-lg">VS</span>
        </div>
      </div>

      {/* Right side */}
      <div className="w-1/2 relative">
        <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
        <div className="absolute top-3 right-3 flex items-center space-x-1">
          <div className="bg-rose-600 px-2 py-0.5 rounded text-[10px] font-bold shadow-lg">POINTS: 850K</div>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center flex-row-reverse">
          <img src="https://i.pravatar.cc/50?u=2" className="w-8 h-8 rounded-full border-2 border-white shadow-lg ml-2" alt="" />
          <span className="text-xs font-bold text-white drop-shadow-md">Marco V</span>
        </div>
      </div>
    </div>
    
    <div className="mt-6 flex flex-col space-y-2">
      <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
        <span>60% Energy</span>
        <span>40% Energy</span>
      </div>
      <div className="pk-gradient h-4 rounded-full relative overflow-hidden shadow-inner border border-white/5">
        <div className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-blue-700 to-blue-400 transition-all duration-1000" style={{ width: '60%' }}></div>
        <div className="absolute left-[60%] top-0 bottom-0 w-1 bg-white/20 z-10 blur-[1px]"></div>
      </div>
    </div>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigation: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '#' },
    { id: 'user', label: 'User Management', icon: <Users size={20} />, path: '#' },
    { id: 'user-verification', label: 'User Verification', icon: <ShieldCheck size={20} />, path: '#' },
    { id: 'host-app', label: 'Host Application', icon: <FileText size={20} />, path: '#' },
    { id: 'host-list', label: 'Host List', icon: <Mic size={20} />, path: '#' },
    { id: 'agency', label: 'Agency Management', icon: <UsersRound size={20} />, path: '#' },
    { id: 'coin-trader', label: 'Coin Trader', icon: <Coins size={20} />, path: '#' },
    { id: 'banners', label: 'Banner System', icon: <ImageIcon size={20} />, path: '#' },
    { id: 'hashtags', label: 'Hashtags', icon: <Hash size={20} />, path: '#' },
    { id: 'games', label: 'Game Management', icon: <Gamepad2 size={20} />, path: '#' },
    { id: 'history', label: 'Game History', icon: <History size={20} />, path: '#' },
    { id: 'plans', label: 'Coin Plans', icon: <CreditCard size={20} />, path: '#' },
    { id: 'orders', label: 'Order History', icon: <History size={20} />, path: '#' },
    { id: 'wealth', label: 'Wealth Levels', icon: <Award size={20} />, path: '#' },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} />, path: '#' },
    { id: 'referral', label: 'Referral System', icon: <TrendingUp size={20} />, path: '#' },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-72' : 'w-20'}`}>
        <div className="p-6 flex items-center space-x-4 border-b border-slate-800 h-20">
          <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Video className="text-white w-6 h-6" />
          </div>
          {sidebarOpen && <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent truncate">TINGLE ADMIN</h1>}
        </div>
        
        <div className="flex-1 overflow-y-auto sidebar-scroll py-4">
          {navigation.map((item) => (
            <SidebarItem 
              key={item.id} 
              item={item} 
              active={activeTab === item.id} 
              onClick={() => setActiveTab(item.id)} 
            />
          ))}
        </div>
        
        <div className="p-4 border-t border-slate-800">
          <button className="w-full flex items-center px-6 py-3 text-slate-400 hover:text-rose-500 hover:bg-rose-500/5 transition-all rounded-xl">
            <LogOut size={20} className="mr-4" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-950 flex flex-col">
        {/* Navigation Bar */}
        <header className="h-20 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search global users, host ID, agency metrics..." 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative group p-2 rounded-lg hover:bg-slate-800 transition-all cursor-pointer">
              <Bell size={20} className="text-slate-400 group-hover:text-white transition-colors" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full border-2 border-slate-900"></span>
            </div>
            <div className="h-8 w-[1px] bg-slate-800 mx-2"></div>
            <div className="flex items-center space-x-3 cursor-pointer group p-1 pr-3 rounded-full hover:bg-slate-800 transition-all">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-white group-hover:text-pink-400 transition-colors">Admin Tingle</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black opacity-60">Master Root</p>
              </div>
              <div className="relative">
                <img src="https://i.pravatar.cc/150?u=admin" className="w-10 h-10 rounded-full border-2 border-slate-700 group-hover:border-pink-500 transition-all shadow-lg" alt="Avatar" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-900"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic View Port */}
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto w-full">
          {activeTab === 'dashboard' ? (
            <>
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">Network Control Panel</h2>
                  <p className="text-slate-400 text-lg">Centralized monitoring of global streaming activities and ecosystem health.</p>
                </div>
                <div className="flex space-x-3">
                  <button className="px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-all border border-slate-700 shadow-xl">Export Report</button>
                  <button className="px-5 py-2.5 rounded-xl bg-pink-500 text-white text-sm font-semibold hover:bg-pink-600 transition-all shadow-xl shadow-pink-500/20">Generate Keys</button>
                </div>
              </div>

              {/* Top Level Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Global Active Users" value="1,244,592" change="+12.5%" icon={<UsersIcon size={24} />} color="blue" />
                <StatCard title="On-Air Hosts" value="18,240" change="+4.2%" icon={<Mic size={24} />} color="pink" />
                <StatCard title="Gross Transaction" value="$1,422,380" change="+18.7%" icon={<Coins size={24} />} color="emerald" />
                <StatCard title="Real-time PKs" value="2,452" change="-2.1%" icon={<Swords size={24} />} color="rose" />
              </div>

              {/* Main Visualization Components */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-8">
                  <WorldMapWithTooltips />
                  <UserTable />
                </div>
                <div className="space-y-8">
                  <PKBattlePreview />
                  
                  {/* Agency Leaderboard */}
                  <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-transparent border-indigo-500/10">
                    <h3 className="text-lg font-semibold mb-6 flex items-center justify-between">
                      <div className="flex items-center">
                        <Store className="w-5 h-5 mr-2 text-indigo-400" />
                        Premier Agencies
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Top 3</span>
                    </h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Elite Streamers', income: '$45K', members: 120, trend: 'up' },
                        { name: 'Star Network', income: '$38K', members: 85, trend: 'up' },
                        { name: 'Global Talent', income: '$29K', members: 210, trend: 'down' },
                      ].map((agency, i) => (
                        <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 hover:bg-slate-900/60 transition-all cursor-pointer group">
                          <div className="flex items-center">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-black text-xs mr-3 ${
                              i === 0 ? 'bg-amber-500/20 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.2)]' : 
                              i === 1 ? 'bg-slate-400/20 text-slate-400' : 'bg-orange-800/20 text-orange-800'
                            }`}>
                              #{i + 1}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">{agency.name}</div>
                              <div className="text-[10px] text-slate-500 font-medium">{agency.members} Certified Hosts</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-black text-emerald-500">{agency.income}</div>
                            <div className={`text-[10px] font-bold ${agency.trend === 'up' ? 'text-emerald-500/70' : 'text-rose-500/70'}`}>
                              {agency.trend === 'up' ? '▲' : '▼'} 8.2%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-6 py-3 text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-all">View All Agencies</button>
                  </div>

                  {/* System Administration Shortcuts */}
                  <div className="glass-panel p-6 rounded-2xl bg-gradient-to-t from-slate-900 to-transparent">
                    <h3 className="text-sm font-black text-slate-500 uppercase tracking-wider mb-6">Quick System Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <button className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-800/50 hover:bg-pink-500 hover:scale-[1.02] transition-all group border border-white/5 shadow-lg">
                        <Video size={24} className="mb-3 text-pink-500 group-hover:text-white" />
                        <span className="text-xs font-bold">Platform Blast</span>
                      </button>
                      <button className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-800/50 hover:bg-blue-500 hover:scale-[1.02] transition-all group border border-white/5 shadow-lg">
                        <Users size={24} className="mb-3 text-blue-500 group-hover:text-white" />
                        <span className="text-xs font-bold">Host Audit</span>
                      </button>
                      <button className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-800/50 hover:bg-emerald-500 hover:scale-[1.02] transition-all group border border-white/5 shadow-lg">
                        <ImageIcon size={24} className="mb-3 text-emerald-500 group-hover:text-white" />
                        <span className="text-xs font-bold">Ad Delivery</span>
                      </button>
                      <button className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-800/50 hover:bg-amber-500 hover:scale-[1.02] transition-all group border border-white/5 shadow-lg">
                        <Settings size={24} className="mb-3 text-amber-500 group-hover:text-white" />
                        <span className="text-xs font-bold">Maintenance</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[70vh] glass-panel rounded-[3rem] p-12 text-center">
              <div className="w-32 h-32 bg-slate-800/50 rounded-full flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 rounded-full border-4 border-dashed border-pink-500/20 animate-spin-slow"></div>
                <Settings size={64} className="text-pink-500/50 animate-pulse" />
              </div>
              <h2 className="text-4xl font-black text-white mb-4">{navigation.find(n => n.id === activeTab)?.label} Module</h2>
              <p className="text-slate-500 text-lg max-w-md mx-auto">This subsystem is currently under high-load synchronization. Real-time data will be available shortly.</p>
              <div className="mt-10 flex space-x-4">
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-2xl transition-all border border-slate-700 shadow-2xl"
                >
                  Return to Base
                </button>
                <button className="px-10 py-4 bg-pink-500 hover:bg-pink-600 text-white font-black rounded-2xl transition-all shadow-2xl shadow-pink-500/30">
                  Force Refresh
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// Application entry point
const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
