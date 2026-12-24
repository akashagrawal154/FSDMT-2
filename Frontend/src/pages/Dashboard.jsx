
import Employees from './Employees';
import Departments from './Departments';
import Attendance from './Attendance';
import Leave from './Leave';
import Payroll from './Payroll';
import Reports from './Reports';
import SettingsPage from './Settings';

import {
    LayoutDashboard,
    Users,
    Building2,
    CalendarCheck,
    ClipboardList,
    Wallet,
    ChartNoAxesCombined,
    Settings,
    Search,
    Bell,
    ChevronDown,
    UserPlus,
    Clock,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    Menu,
    LogOut
} from 'lucide-react';

import { useState } from 'react';

const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Employees', icon: Users },
    { name: 'Departments', icon: Building2 },
    { name: 'Attendance', icon: CalendarCheck },
    { name: 'Leave Requests', icon: ClipboardList },
    { name: 'Payroll', icon: Wallet },
    { name: 'Reports', icon: ChartNoAxesCombined }
];

function Dashboard({ onLogout }) {
    const [activePage, setActivePage] = useState('Dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const stats = [
        { title: 'Total Employees', value: '248', change: '+12.5%', positive: true, icon: Users, color: 'blue' },
        { title: 'Present Today', value: '215', change: '+8.2%', positive: true, icon: CalendarCheck, color: 'green' },
        { title: 'On Leave', value: '18', change: '-2.4%', positive: true, icon: Clock, color: 'orange' },
        { title: 'Pending Requests', value: '12', change: '+4.3%', positive: false, icon: ClipboardList, color: 'purple' }
    ];

    const activities = [
        { name: 'Sarah Johnson', action: 'submitted a leave request', time: '10 minutes ago', initials: 'SJ', color: 'pink' },
        { name: 'Michael Chen', action: 'checked in for today', time: '25 minutes ago', initials: 'MC', color: 'blue' },
        { name: 'Emily Davis', action: 'updated her profile', time: '1 hour ago', initials: 'ED', color: 'green' },
        { name: 'James Wilson', action: 'submitted a leave request', time: '2 hours ago', initials: 'JW', color: 'orange' }
    ];

    const departments = [
        { name: 'Engineering', count: 85, percentage: 85 },
        { name: 'Marketing', count: 52, percentage: 52 },
        { name: 'Human Resources', count: 38, percentage: 38 },
        { name: 'Finance', count: 43, percentage: 43 },
        { name: 'Operations', count: 30, percentage: 30 }
    ];

    const renderPage = () => {
        switch (activePage) {
            case 'Employees':
                return <Employees />;
            case 'Departments':
                return <Departments />;
            case 'Attendance':
                return <Attendance />;
            case 'Leave Requests':
                return <Leave />;
            case 'Payroll':
                return <Payroll />;
            case 'Reports':
                return <Reports />;
            case 'Settings':
                return <SettingsPage />;
            default:
                return (
                    <div className="dashboard-content">
                        <div className="welcome-section">
                            <div>
                                <h1>
                                    Welcome back, Admin! <span>👋</span>
                                </h1>
                                <p>
                                    Here's what's happening with your organization today.
                                </p>
                            </div>

                            <button
                                className="primary-button"
                                onClick={() => setActivePage('Employees')}
                                type="button"
                            >
                                <UserPlus size={18} />
                                Add Employee
                            </button>
                        </div>

                        <section className="stats-grid">
                            {stats.map((stat) => {
                                const Icon = stat.icon;

                                return (
                                    <div className="stat-card" key={stat.title}>
                                        <div className="stat-top">
                                            <div className={`stat-icon ${stat.color}`}>
                                                <Icon size={21} />
                                            </div>

                                            <button className="more-button" type="button">
                                                <MoreHorizontal size={20} />
                                            </button>
                                        </div>

                                        <p>{stat.title}</p>

                                        <div className="stat-bottom">
                                            <h2>{stat.value}</h2>

                                            <span className={stat.positive ? 'trend positive' : 'trend negative'}>
                                                {stat.positive
                                                    ? <ArrowUpRight size={15} />
                                                    : <ArrowDownRight size={15} />
                                                }
                                                {stat.change}
                                            </span>
                                        </div>

                                        <span className="stat-caption">
                                            Compared to last month
                                        </span>
                                    </div>
                                );
                            })}
                        </section>

                        <section className="dashboard-grid">
                            <div className="panel attendance-panel">
                                <div className="panel-heading">
                                    <div>
                                        <h3>Attendance Overview</h3>
                                        <p>Weekly attendance statistics</p>
                                    </div>

                                    <select defaultValue="This Week">
                                        <option>This Week</option>
                                        <option>Last Week</option>
                                    </select>
                                </div>

                                <div className="chart-legend">
                                    <span>
                                        <i className="legend-present" /> Present
                                    </span>
                                    <span>
                                        <i className="legend-absent" /> Absent
                                    </span>
                                </div>

                                <div className="bar-chart">
                                    {[
                                        ['Mon', 78, 14],
                                        ['Tue', 88, 10],
                                        ['Wed', 72, 19],
                                        ['Thu', 92, 6],
                                        ['Fri', 83, 12],
                                        ['Sat', 48, 8],
                                        ['Sun', 12, 3]
                                    ].map(([day, present, absent]) => (
                                        <div className="bar-column" key={day}>
                                            <div className="bar-stack">
                                                <div
                                                    className="bar-present"
                                                    style={{ height: `${present}%` }}
                                                />

                                                <div
                                                    className="bar-absent"
                                                    style={{ height: `${absent}%` }}
                                                />
                                            </div>

                                            <span>{day}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="panel department-panel">
                                <div className="panel-heading">
                                    <div>
                                        <h3>Department Overview</h3>
                                        <p>Employees by department</p>
                                    </div>

                                    <button className="more-button" type="button">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </div>

                                <div className="department-list">
                                    {departments.map((department) => (
                                        <div className="department-item" key={department.name}>
                                            <div className="department-info">
                                                <strong>{department.name}</strong>
                                                <span>{department.count} employees</span>
                                            </div>

                                            <div className="progress-track">
                                                <div
                                                    style={{ width: `${department.percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="panel activity-panel">
                            <div className="panel-heading">
                                <div>
                                    <h3>Recent Activity</h3>
                                    <p>Latest updates from your employees</p>
                                </div>

                                <button
                                    className="view-all"
                                    onClick={() => setActivePage('Employees')}
                                    type="button"
                                >
                                    View all <ArrowUpRight size={16} />
                                </button>
                            </div>

                            <div className="activity-list">
                                {activities.map((activity) => (
                                    <div className="activity-item" key={activity.name}>
                                        <div className={`avatar ${activity.color}`}>
                                            {activity.initials}
                                        </div>

                                        <div className="activity-description">
                                            <strong>{activity.name}</strong>
                                            <span>{activity.action}</span>
                                        </div>

                                        <span className="activity-time">
                                            {activity.time}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <footer className="footer">
                            © 2026 PeopleFlow. Employee Management System.
                            <span>Made for better workplace management.</span>
                        </footer>
                    </div>
                );
        }
    };

    return (
        <div className="app-layout">
            <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
                <div className="brand">
                    <div className="brand-icon">
                        <Users size={23} />
                    </div>
                    <span>
                        People<span className="brand-highlight">Flow</span>
                    </span>
                </div>

                <div className="menu-label">MAIN MENU</div>

                <nav className="sidebar-menu">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.name}
                                className={`menu-item ${activePage === item.name ? 'active' : ''}`}
                                onClick={() => {
                                    setActivePage(item.name);
                                    setSidebarOpen(false);
                                }}
                                type="button"
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>

                                {item.name === 'Leave Requests' && (
                                    <span className="menu-count">5</span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className={`menu-item ${activePage === 'Settings' ? 'active' : ''}`}
                        onClick={() => {
                            setActivePage('Settings');
                            setSidebarOpen(false);
                        }}
                        type="button"
                    >
                        <Settings size={19} />
                        <span>Settings</span>
                    </button>

                    <div className="sidebar-profile">
                        <div className="avatar admin-avatar">AA</div>

                        <div className="profile-info">
                            <strong>Admin User</strong>
                            <span>Administrator</span>
                        </div>

                        <button
                            className="logout-button"
                            onClick={onLogout}
                            title="Logout"
                            type="button"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div className="topbar-left">
                        <button
                            className="mobile-menu"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            type="button"
                        >
                            <Menu size={22} />
                        </button>

                        <div>
                            <div className="breadcrumb">
                                Pages / <strong>{activePage}</strong>
                            </div>
                            <h2>{activePage}</h2>
                        </div>
                    </div>

                    <div className="topbar-actions">
                        <div className="search-box">
                            <Search size={18} />
                            <input placeholder="Search anything..." />
                            <span>⌘ K</span>
                        </div>

                        <button className="notification-button" type="button">
                            <Bell size={20} />
                            <i />
                        </button>

                        <div className="topbar-user">
                            <div className="avatar admin-avatar">AA</div>

                            <div className="topbar-user-info">
                                <strong>Admin User</strong>
                                <span>HR Administrator</span>
                            </div>

                            <ChevronDown size={17} />
                        </div>
                    </div>
                </header>

                {renderPage()}
            </main>
        </div>
    );
}

export default Dashboard;
