import React, { useState, useEffect, useRef } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  Navigate,
  useNavigate
} from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Bell, 
  User, 
  ChevronRight, 
  CheckCircle2, 
  Lock,
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Star,
  Zap,
  Target,
  TrendingUp,
  Code,
  Layers,
  Cpu,
  Globe,
  Rocket,
  Shield,
  Sparkles,
  Menu,
  X,
  Save,
  Download,
  RefreshCw,
  Search,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  Calendar,
  DollarSign,
  Bookmark,
  Share2,
  Printer,
  Eye,
  EyeOff,
  Moon,
  Sun,
  MessageSquare,
  ThumbsUp,
  Hash,
  Link2,
  Github,
  Linkedin,
  Twitter,
  Upload,
  Trash2,
  Plus,
  Minus,
  MoreHorizontal,
  Filter,
  SortAsc,
  PieChart,
  Activity,
  Flame,
  Trophy,
  Medal,
  Crown
} from 'lucide-react';

// ============================================
// LOCAL STORAGE UTILITIES
// ============================================
const STORAGE_KEY = 'career_ace_master_data';

const defaultData = {
  userName: '',
  readinessScore: 45,
  resumeBuilt: false,
  darkMode: true,
  notifications: [],
  jobApplications: [],
  achievements: [],
  streakDays: 0,
  lastActive: null,
  resumeData: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    summary: '',
    experience: [{ company: '', role: '', duration: '', description: '' }],
    education: [{ institution: '', degree: '', year: '' }],
    skills: [],
    certifications: [],
    projects: []
  },
  atsScore: null,
  atsFeedback: []
};

const loadData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...defaultData, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error('Error loading data:', e);
  }
  return defaultData;
};

const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving data:', e);
  }
};

// ============================================
// SVG READINESS GAUGE COMPONENT
// ============================================
const ReadinessGauge = ({ percentage, size = 280, strokeWidth = 20 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;
  
  const getColor = (pct) => {
    if (pct < 50) return '#ef4444';
    if (pct < 75) return '#f59e0b';
    if (pct < 90) return '#3b82f6';
    return '#10b981';
  };

  const color = getColor(percentage);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
          style={{
            filter: `drop-shadow(0 0 10px ${color}40)`
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-white">{percentage}%</span>
        <span className="text-sm text-slate-400 mt-1">Ready</span>
      </div>
    </div>
  );
};

// ============================================
// NOTIFICATIONS PANEL COMPONENT
// ============================================
const NotificationsPanel = ({ data, setData, isOpen, onClose }) => {
  const clearAll = () => {
    const newData = { ...data, notifications: [] };
    setData(newData);
    saveData(newData);
  };

  const removeNotification = (index) => {
    const newNotifications = [...data.notifications];
    newNotifications.splice(index, 1);
    const newData = { ...data, notifications: newNotifications };
    setData(newData);
    saveData(newData);
  };

  const markAllRead = () => {
    const newNotifications = data.notifications.map(n => ({ ...n, read: true }));
    const newData = { ...data, notifications: newNotifications };
    setData(newData);
    saveData(newData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-950 border-l border-slate-800 h-full overflow-y-auto">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">Notifications</h2>
            {data.notifications.filter(n => !n.read).length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-xs">
                {data.notifications.filter(n => !n.read).length}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={markAllRead} className="text-xs text-slate-400 hover:text-white">Mark all read</button>
            <button onClick={clearAll} className="text-xs text-red-400 hover:text-red-300">Clear all</button>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {data.notifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500">No notifications yet</p>
            </div>
          ) : (
            data.notifications.map((notification, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-xl border ${notification.read ? 'bg-slate-900/50 border-slate-800' : 'bg-blue-900/10 border-blue-600/30'} relative group`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${notification.read ? 'bg-slate-600' : 'bg-blue-500'}`} />
                  <div className="flex-1">
                    <p className="text-white text-sm">{notification.message}</p>
                    <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                  </div>
                  <button 
                    onClick={() => removeNotification(idx)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-slate-800 transition-all"
                  >
                    <X className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// ACHIEVEMENT BADGE COMPONENT
// ============================================
const AchievementBadge = ({ achievement }) => {
  const icons = {
    streak: Flame,
    completion: CheckCircle2,
    mastery: Trophy,
    special: Crown,
    milestone: Medal
  };
  const Icon = icons[achievement.type] || Star;
  
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 hover:border-yellow-600/30 transition-all group">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${achievement.unlocked ? 'bg-yellow-600/20' : 'bg-slate-800'}`}>
        <Icon className={`w-6 h-6 ${achievement.unlocked ? 'text-yellow-400' : 'text-slate-600'}`} />
      </div>
      <div className="flex-1">
        <p className={`font-medium ${achievement.unlocked ? 'text-white' : 'text-slate-500'}`}>{achievement.title}</p>
        <p className="text-xs text-slate-500">{achievement.description}</p>
      </div>
      {achievement.unlocked && (
        <span className="text-xs text-yellow-400 font-medium">Unlocked!</span>
      )}
    </div>
  );
};

// ============================================
// ACTIVITY HEATMAP COMPONENT
// ============================================
const ActivityHeatmap = ({ data }) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeks = Array.from({ length: 12 }, (_, i) => i);
  
  const getIntensity = (dayIndex, weekIndex) => {
    // Simulate activity data based on streak
    const totalDays = weekIndex * 7 + dayIndex;
    if (totalDays < data.streakDays) {
      return Math.random() > 0.3 ? 'bg-emerald-500' : 'bg-emerald-600';
    }
    return 'bg-slate-800';
  };

  return (
    <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-400" />
          Activity Heatmap
        </h3>
        <span className="text-sm text-slate-400">{data.streakDays} day streak</span>
      </div>
      <div className="flex gap-1">
        {weeks.map((week) => (
          <div key={week} className="flex flex-col gap-1">
            {days.map((day, dayIdx) => (
              <div
                key={`${week}-${dayIdx}`}
                className={`w-3 h-3 rounded-sm ${getIntensity(dayIdx, week)} transition-all hover:ring-2 hover:ring-emerald-400/50`}
                title={`${day} - Week ${week + 1}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-slate-800" />
          <div className="w-3 h-3 rounded-sm bg-emerald-900" />
          <div className="w-3 h-3 rounded-sm bg-emerald-700" />
          <div className="w-3 h-3 rounded-sm bg-emerald-500" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};

// ============================================
// SIDEBAR COMPONENT
// ============================================
const Sidebar = ({ data, setData, isMobileOpen, setIsMobileOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Landing' },
    { path: '/dashboard', icon: Target, label: 'Dashboard' },
    { path: '/builder', icon: FileText, label: 'Resume Builder' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-72 bg-slate-950 border-r border-slate-800
        transform transition-transform duration-300
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col h-screen overflow-hidden
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CareerAce</h1>
              <p className="text-xs text-slate-400">Placement Suite</p>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">Main</p>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive(item.path) 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }
                `}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Job Notification Hub Button */}
        <div className="p-4 border-t border-slate-800">
          <a
            href="https://job-tracker-notification-theta-three-8v8obr5cv.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-500 hover:to-blue-600 transition-all shadow-lg shadow-blue-900/20"
          >
            <Bell className="w-4 h-4" />
            <span className="flex-1">Job Notification Hub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* User Profile Mini */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-900/50">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
              <User className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {data.userName || 'Guest User'}
              </p>
              <p className="text-xs text-slate-500">
                {data.readinessScore}% Ready
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

// ============================================
// LANDING PAGE
// ============================================
const LandingPage = ({ data }) => {
  const navigate = useNavigate();

  const features = [
    { icon: FileText, title: 'AI Resume Builder', desc: 'Build ATS-optimized resumes' },
    { icon: Target, title: 'Readiness Gauge', desc: 'Track your placement readiness' },
    { icon: Bell, title: 'Job Notifications', desc: 'Never miss an opportunity' },
    { icon: Award, title: 'KodNest Rail', desc: 'Structured learning path' },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-slate-950" />
        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>The Ultimate Placement Suite</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Ace Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Dream Career</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
              CareerAce combines AI-powered resume building, placement readiness tracking, 
              and structured interview preparation in one powerful platform.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/30"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate('/builder')}
                className="px-8 py-4 rounded-2xl bg-slate-800 text-white font-semibold hover:bg-slate-700 transition-all border border-slate-700"
              >
                Build Resume
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-blue-600/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-all">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-white mb-2">95%</p>
              <p className="text-slate-400">Placement Rate</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-400 mb-2">500+</p>
              <p className="text-slate-400">Companies Hiring</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-emerald-400 mb-2">10K+</p>
              <p className="text-slate-400">Students Placed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// DASHBOARD PAGE
// ============================================
const Dashboard = ({ data, setData }) => {
  const [localName, setLocalName] = useState(data.userName);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    setLocalName(data.userName);
    // Update streak on load
    const today = new Date().toDateString();
    if (data.lastActive !== today) {
      const newData = { 
        ...data, 
        lastActive: today,
        streakDays: data.lastActive === new Date(Date.now() - 86400000).toDateString() 
          ? data.streakDays + 1 
          : 1
      };
      setData(newData);
      saveData(newData);
    }
  }, []);

  const handleNameSave = () => {
    const newData = { ...data, userName: localName };
    if (localName && !data.userName) {
      newData.readinessScore = 90;
      addNotification(newData, '🎉 Profile completed! Your readiness score increased to 90%');
    }
    setData(newData);
    saveData(newData);
  };

  const addNotification = (currentData, message) => {
    const newNotification = {
      message,
      time: 'Just now',
      read: false
    };
    currentData.notifications = [newNotification, ...(currentData.notifications || [])].slice(0, 50);
  };

  const stats = [
    { label: 'Profile Complete', value: data.userName ? '100%' : '60%', icon: User, trend: '+5%' },
    { label: 'Resume Status', value: data.resumeBuilt ? 'Built' : 'Pending', icon: FileText, trend: data.resumeBuilt ? 'Done' : 'Action needed' },
    { label: 'ATS Score', value: data.atsScore ? `${data.atsScore}/100` : 'N/A', icon: Award, trend: data.atsScore >= 90 ? 'Excellent' : data.atsScore >= 75 ? 'Good' : 'Needs work' },
    { label: 'Day Streak', value: `${data.streakDays || 0}`, icon: Flame, trend: 'Keep it up!' },
  ];

  const achievements = [
    { id: 1, title: 'Getting Started', description: 'Complete your profile', type: 'completion', unlocked: !!data.userName },
    { id: 2, title: '7-Day Streak', description: 'Use CareerAce for 7 days', type: 'streak', unlocked: data.streakDays >= 7 },
    { id: 3, title: 'Resume Master', description: 'Build your first resume', type: 'mastery', unlocked: data.resumeBuilt },
    { id: 4, title: 'Skill Collector', description: 'Add 10+ skills to your resume', type: 'milestone', unlocked: (data.resumeData?.skills?.length || 0) >= 10 },
    { id: 5, title: 'ATS Champion', description: 'Score 90+ on ATS scan', type: 'special', unlocked: data.atsScore >= 90 },
  ];

  const recentJobs = [
    { company: 'Google', role: 'Software Engineer', type: 'Full-time', location: 'Bangalore', posted: '2h ago', logo: 'G' },
    { company: 'Microsoft', role: 'Frontend Developer', type: 'Full-time', location: 'Hyderabad', posted: '5h ago', logo: 'M' },
    { company: 'Amazon', role: 'SDE-1', type: 'Full-time', location: 'Chennai', posted: '1d ago', logo: 'A' },
  ];

  const quickActions = [
    { label: 'Build Resume', icon: FileText, path: '/builder', color: 'blue', desc: 'AI-powered builder' },
    { label: 'View Jobs', icon: Briefcase, href: 'https://job-tracker-notification-theta-three-8v8obr5cv.vercel.app', external: true, color: 'emerald', desc: '500+ openings' },
    { label: 'Score Resume', icon: Award, path: '/builder', color: 'purple', desc: 'ATS optimization' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Notifications Panel */}
      <NotificationsPanel 
        data={data} 
        setData={setData} 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)} 
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back, {data.userName || 'Guest'}! Track your placement readiness.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowNotifications(true)}
            className="relative p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <Bell className="w-5 h-5" />
            {data.notifications?.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                {data.notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="text-white font-medium">{data.streakDays || 0}</span>
            <span className="text-slate-400 text-sm">day streak</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Readiness Gauge Card */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent" />
            <div className="relative">
              <h2 className="text-lg font-semibold text-white mb-6">Placement Readiness</h2>
              <div className="flex justify-center">
                <ReadinessGauge percentage={data.readinessScore} />
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-slate-400 text-sm">
                  {data.readinessScore < 90 
                    ? 'Complete your profile and build a resume to increase your score!'
                    : 'Excellent! You\'re ready for placements!'}
                </p>
                {data.readinessScore >= 90 && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/20 text-emerald-400 text-sm">
                    <Trophy className="w-4 h-4" />
                    <span>Placement Ready!</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Activity Heatmap */}
          <ActivityHeatmap data={data} />

          {/* Profile Settings */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <User className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-semibold text-white">Profile Settings</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Full Name</label>
                <input
                  type="text"
                  value={localName}
                  onChange={(e) => setLocalName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-600 transition-all"
                />
              </div>
              <button
                onClick={handleNameSave}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Profile
              </button>
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h2 className="text-lg font-semibold text-white">Achievements</h2>
              </div>
              <span className="text-sm text-slate-400">
                {achievements.filter(a => a.unlocked).length}/{achievements.length}
              </span>
            </div>
            <div className="space-y-3">
              {achievements.slice(0, 4).map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-900/50 border border-slate-800 p-5 hover:border-blue-600/30 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
                    <stat.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  {stat.trend && (
                    <span className={`text-xs ${stat.trend.includes('+') || stat.trend === 'Done' || stat.trend === 'Excellent' ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {stat.trend}
                    </span>
                  )}
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {quickActions.map((action, idx) => (
                action.external ? (
                  <a
                    key={idx}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-600/30 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-600/10 flex items-center justify-center mb-3 group-hover:bg-emerald-600/20 transition-all">
                      <action.icon className="w-6 h-6 text-emerald-400" />
                    </div>
                    <p className="text-white font-medium">{action.label}</p>
                    <p className="text-xs text-slate-500 mt-1">{action.desc}</p>
                  </a>
                ) : (
                  <Link
                    key={idx}
                    to={action.path}
                    className={`p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-${action.color}-600/30 transition-all group`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-${action.color}-600/10 flex items-center justify-center mb-3 group-hover:bg-${action.color}-600/20 transition-all`}>
                      <action.icon className={`w-6 h-6 text-${action.color}-400`} />
                    </div>
                    <p className="text-white font-medium">{action.label}</p>
                    <p className="text-xs text-slate-500 mt-1">{action.desc}</p>
                  </Link>
                )
              ))}
            </div>
          </div>

          {/* Recent Jobs */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-400" />
                Recent Job Openings
              </h2>
              <a 
                href="https://job-tracker-notification-theta-three-8v8obr5cv.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                View all <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="space-y-3">
              {recentJobs.map((job, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xl font-bold text-slate-400">
                    {job.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{job.role}</h3>
                    <p className="text-sm text-slate-400">{job.company} • {job.location}</p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      {job.posted}
                    </span>
                  </div>
                  <a
                    href="https://job-tracker-notification-theta-three-8v8obr5cv.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-blue-600/10 text-blue-400 text-sm font-medium hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Apply
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Job Notification Hub CTA */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-900/30 to-slate-900/50 border border-blue-600/20 p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center">
                  <Bell className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Job Notification Hub</h3>
                  <p className="text-slate-400">Get instant alerts for new job openings</p>
                </div>
              </div>
              <a
                href="https://job-tracker-notification-theta-three-8v8obr5cv.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                Open Hub
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// RESUME BUILDER PAGE
// ============================================
const ResumeBuilder = ({ data, setData }) => {
  const [resume, setResume] = useState(data.resumeData);
  const [activeTab, setActiveTab] = useState('personal');
  const [isScoring, setIsScoring] = useState(false);

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Star },
    { id: 'projects', label: 'Projects', icon: Code },
    { id: 'social', label: 'Links', icon: Link2 },
  ];

  const handleInputChange = (section, field, value, index = null) => {
    const newResume = { ...resume };
    if (index !== null) {
      newResume[section][index][field] = value;
    } else {
      newResume[section] = value;
    }
    setResume(newResume);
  };

  const addItem = (section) => {
    const newResume = { ...resume };
    if (section === 'experience') {
      newResume.experience.push({ company: '', role: '', duration: '', description: '' });
    } else if (section === 'education') {
      newResume.education.push({ institution: '', degree: '', year: '' });
    }
    setResume(newResume);
  };

  const removeItem = (section, index) => {
    const newResume = { ...resume };
    newResume[section].splice(index, 1);
    setResume(newResume);
  };

  const handleSave = () => {
    const newData = { 
      ...data, 
      resumeData: resume,
      resumeBuilt: true,
      readinessScore: 95
    };
    setData(newData);
    saveData(newData);
  };

  const handleScoreResume = () => {
    setIsScoring(true);
    setTimeout(() => {
      // Calculate realistic ATS score based on resume content
      let score = 60;
      const feedback = [];
      
      if (resume.fullName) score += 5;
      else feedback.push({ type: 'error', message: 'Add your full name' });
      
      if (resume.email && resume.email.includes('@')) score += 5;
      else feedback.push({ type: 'error', message: 'Add a valid email address' });
      
      if (resume.phone) score += 5;
      else feedback.push({ type: 'warning', message: 'Add phone number for better reachability' });
      
      if (resume.summary && resume.summary.length > 50) score += 10;
      else feedback.push({ type: 'warning', message: 'Expand your professional summary (50+ chars)' });
      
      if (resume.experience.some(e => e.company && e.role)) score += 10;
      else feedback.push({ type: 'error', message: 'Add at least one work experience' });
      
      if (resume.education.some(e => e.institution)) score += 10;
      else feedback.push({ type: 'error', message: 'Add education details' });
      
      if (resume.skills.length >= 5) score += 10;
      else feedback.push({ type: 'warning', message: `Add more skills (${resume.skills.length}/5 minimum)` });
      
      if (resume.projects && resume.projects.length > 0) score += 5;
      
      if (resume.linkedin) score += 5;
      if (resume.github) score += 5;
      
      // Cap at 98
      score = Math.min(score, 98);
      
      const newData = { 
        ...data, 
        atsScore: score,
        atsFeedback: feedback
      };
      setData(newData);
      saveData(newData);
      setIsScoring(false);
    }, 2000);
  };

  const addSkill = (skill) => {
    if (skill && !resume.skills.includes(skill)) {
      const newResume = { ...resume, skills: [...resume.skills, skill] };
      setResume(newResume);
    }
  };

  const removeSkill = (skill) => {
    const newResume = { ...resume, skills: resume.skills.filter(s => s !== skill) };
    setResume(newResume);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI Resume Builder</h1>
          <p className="text-slate-400">Create an ATS-optimized resume in minutes</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleScoreResume}
            disabled={isScoring}
            className="px-4 py-2 rounded-xl bg-slate-800 text-white font-medium hover:bg-slate-700 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isScoring ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Score Resume
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Resume
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Form */}
        <div className="space-y-6">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
                  ${activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                  }
                `}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form Content */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-6">
            {activeTab === 'personal' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={resume.fullName}
                    onChange={(e) => handleInputChange('fullName', null, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Email</label>
                    <input
                      type="email"
                      value={resume.email}
                      onChange={(e) => handleInputChange('email', null, e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={resume.phone}
                      onChange={(e) => handleInputChange('phone', null, e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Location</label>
                  <input
                    type="text"
                    value={resume.location}
                    onChange={(e) => handleInputChange('location', null, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Professional Summary</label>
                  <textarea
                    value={resume.summary}
                    onChange={(e) => handleInputChange('summary', null, e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600 resize-none"
                  />
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-4">
                {resume.experience.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-400">Experience {idx + 1}</span>
                      {resume.experience.length > 1 && (
                        <button
                          onClick={() => removeItem('experience', idx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company}
                      onChange={(e) => handleInputChange('experience', 'company', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Role"
                      value={exp.role}
                      onChange={(e) => handleInputChange('experience', 'role', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g., Jan 2022 - Present)"
                      value={exp.duration}
                      onChange={(e) => handleInputChange('experience', 'duration', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <textarea
                      placeholder="Description"
                      value={exp.description}
                      onChange={(e) => handleInputChange('experience', 'description', e.target.value, idx)}
                      rows={2}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm resize-none"
                    />
                  </div>
                ))}
                <button
                  onClick={() => addItem('experience')}
                  className="w-full py-3 rounded-xl border border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all"
                >
                  + Add Experience
                </button>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                {resume.education.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-400">Education {idx + 1}</span>
                      {resume.education.length > 1 && (
                        <button
                          onClick={() => removeItem('education', idx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Institution"
                      value={edu.institution}
                      onChange={(e) => handleInputChange('education', 'institution', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={(e) => handleInputChange('education', 'degree', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Year"
                      value={edu.year}
                      onChange={(e) => handleInputChange('education', 'year', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                  </div>
                ))}
                <button
                  onClick={() => addItem('education')}
                  className="w-full py-3 rounded-xl border border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all"
                >
                  + Add Education
                </button>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {resume.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-600/20 text-blue-400 text-sm"
                    >
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="hover:text-blue-300">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Type a skill and press Enter"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      addSkill(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                />
                <p className="text-xs text-slate-500">Press Enter to add a skill</p>
                
                {/* Suggested Skills */}
                <div className="pt-4 border-t border-slate-800">
                  <p className="text-sm text-slate-400 mb-3">Suggested Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'Python', 'Java', 'SQL', 'AWS', 'Docker', 'Git'].map((skill) => (
                      <button
                        key={skill}
                        onClick={() => addSkill(skill)}
                        disabled={resume.skills.includes(skill)}
                        className="px-3 py-1.5 rounded-full bg-slate-800 text-slate-400 text-sm hover:bg-slate-700 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        + {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                {(resume.projects || []).map((proj, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-400">Project {idx + 1}</span>
                      <button
                        onClick={() => removeItem('projects', idx)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Project Name"
                      value={proj.name || ''}
                      onChange={(e) => handleInputChange('projects', 'name', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Technologies used (e.g., React, Node.js)"
                      value={proj.tech || ''}
                      onChange={(e) => handleInputChange('projects', 'tech', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                    <textarea
                      placeholder="Project description"
                      value={proj.description || ''}
                      onChange={(e) => handleInputChange('projects', 'description', e.target.value, idx)}
                      rows={2}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm resize-none"
                    />
                    <input
                      type="text"
                      placeholder="GitHub/Demo Link"
                      value={proj.link || ''}
                      onChange={(e) => handleInputChange('projects', 'link', e.target.value, idx)}
                      className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                    />
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newResume = { ...resume };
                    newResume.projects = [...(newResume.projects || []), { name: '', tech: '', description: '', link: '' }];
                    setResume(newResume);
                  }}
                  className="w-full py-3 rounded-xl border border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all"
                >
                  + Add Project
                </button>
              </div>
            )}

            {activeTab === 'social' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2 flex items-center gap-2">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/yourprofile"
                    value={resume.linkedin || ''}
                    onChange={(e) => handleInputChange('linkedin', null, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/yourusername"
                    value={resume.github || ''}
                    onChange={(e) => handleInputChange('github', null, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Portfolio Website
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourportfolio.com"
                    value={resume.portfolio || ''}
                    onChange={(e) => handleInputChange('portfolio', null, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Live Preview */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-white text-slate-900 p-8 min-h-[600px]">
            <div className="border-b-2 border-slate-200 pb-4 mb-4">
              <h2 className="text-2xl font-bold">{resume.fullName || 'Your Name'}</h2>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-600">
                {resume.email && <span>{resume.email}</span>}
                {resume.phone && <span>{resume.phone}</span>}
                {resume.location && <span>{resume.location}</span>}
              </div>
            </div>

            {resume.summary && (
              <div className="mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Summary</h3>
                <p className="text-sm text-slate-700">{resume.summary}</p>
              </div>
            )}

            {resume.experience.some(e => e.company) && (
              <div className="mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Experience</h3>
                {resume.experience.filter(e => e.company).map((exp, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="flex justify-between items-start">
                      <span className="font-semibold">{exp.role}</span>
                      <span className="text-sm text-slate-500">{exp.duration}</span>
                    </div>
                    <p className="text-sm text-slate-600">{exp.company}</p>
                    <p className="text-sm text-slate-700 mt-1">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {resume.education.some(e => e.institution) && (
              <div className="mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Education</h3>
                {resume.education.filter(e => e.institution).map((edu, idx) => (
                  <div key={idx} className="mb-2">
                    <span className="font-semibold">{edu.degree}</span>
                    <p className="text-sm text-slate-600">{edu.institution} • {edu.year}</p>
                  </div>
                ))}
              </div>
            )}

            {resume.skills.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Skills</h3>
                <p className="text-sm text-slate-700">{resume.skills.join(', ')}</p>
              </div>
            )}

            {(resume.projects || []).some(p => p.name) && (
              <div className="mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Projects</h3>
                {(resume.projects || []).filter(p => p.name).map((proj, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="flex justify-between items-start">
                      <span className="font-semibold">{proj.name}</span>
                      {proj.link && <span className="text-xs text-blue-600">{proj.link}</span>}
                    </div>
                    {proj.tech && <p className="text-xs text-slate-500">{proj.tech}</p>}
                    {proj.description && <p className="text-sm text-slate-700 mt-1">{proj.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {(resume.linkedin || resume.github || resume.portfolio) && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Links</h3>
                <div className="flex flex-wrap gap-3 text-sm">
                  {resume.linkedin && <span className="text-blue-600">LinkedIn</span>}
                  {resume.github && <span className="text-blue-600">GitHub</span>}
                  {resume.portfolio && <span className="text-blue-600">Portfolio</span>}
                </div>
              </div>
            )}
          </div>

          {/* ATS Score Display */}
          {data.atsScore && (
            <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  data.atsScore >= 90 ? 'bg-emerald-600' : 
                  data.atsScore >= 75 ? 'bg-blue-600' : 'bg-amber-600'
                }`}>
                  <span className="text-2xl font-bold text-white">{data.atsScore}</span>
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${
                    data.atsScore >= 90 ? 'text-emerald-400' : 
                    data.atsScore >= 75 ? 'text-blue-400' : 'text-amber-400'
                  }`}>ATS Score</h3>
                  <p className="text-slate-400 text-sm">
                    {data.atsScore >= 90 ? 'Excellent! Your resume is ATS-optimized.' : 
                     data.atsScore >= 75 ? 'Good score. Minor improvements suggested.' : 
                     'Consider improving keywords and formatting.'}
                  </p>
                </div>
              </div>
              
              {/* ATS Feedback */}
              {data.atsFeedback && data.atsFeedback.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-slate-800">
                  <p className="text-sm font-medium text-slate-400 mb-3">Improvement Suggestions:</p>
                  {data.atsFeedback.map((feedback, idx) => (
                    <div key={idx} className={`flex items-start gap-2 text-sm ${
                      feedback.type === 'error' ? 'text-red-400' : 'text-amber-400'
                    }`}>
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{feedback.message}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {data.atsScore >= 90 && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-600/10 border border-emerald-600/20">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-medium">Your resume is ready for submission!</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// PROTECTED ROUTE COMPONENT
// ============================================
const ProtectedRoute = ({ children }) => {
  return children;
};

// ============================================
// MAIN APP COMPONENT
// ============================================
function App() {
  const [data, setData] = useState(defaultData);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = loadData();
    setData(savedData);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-6 h-6 text-blue-600 animate-spin" />
          <span className="text-white">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 flex">
        <Sidebar 
          data={data} 
          setData={setData} 
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />
        
        <main className="flex-1 min-h-screen overflow-y-auto">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Rocket className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">CareerAce</span>
            </div>
            <button
              onClick={() => setIsMobileOpen(true)}
              className="p-2 rounded-lg bg-slate-900 text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <Routes>
            <Route path="/" element={<LandingPage data={data} />} />
            <Route path="/dashboard" element={<Dashboard data={data} setData={setData} />} />
            <Route path="/builder" element={<ResumeBuilder data={data} setData={setData} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
