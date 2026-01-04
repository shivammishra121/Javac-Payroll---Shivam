import Sidebar from './Sidebar';
import { Search, Bell, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

import logo from '../assets/javac.jpg';
import React from 'react';

const MainLayout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isCollapsed, setIsCollapsed] = React.useState(false);
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);
    const profileMenuRef = React.useRef(null);

    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setShowProfileMenu(false);
            }
        };

        if (showProfileMenu) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showProfileMenu]);

    // Don't show layout on login page
    if (location.pathname === '/login') {
        return <>{children}</>;
    }

    const getPageTitle = () => {
        switch (location.pathname) {
            case '/': return 'Dashboard';
            case '/people': return 'Employee Management';
            case '/payments': return 'Payroll & Payments';
            case '/tutors': return 'Tutor Management';
            case '/tutor-payments': return 'Tutor Slips';
            case '/system': return 'System Settings';
            default: return 'Dashboard';
        }
    };

    return (
        <div className="flex bg-[#f8fafc] min-h-screen">
            <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isCollapsed ? 'ml-24' : 'ml-64'}`}>
                {/* Top Navbar */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40">
                    <div className="flex items-center">
                        <h2 className="text-xl font-bold text-gray-800">{getPageTitle()}</h2>
                    </div>

                    <div className="flex items-center space-x-6">
                        {/* Search */}
                        <div className="relative group">
                            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 bg-gray-100 border-transparent border focus:bg-white focus:border-blue-200 rounded-lg text-sm w-64 outline-none transition-all"
                            />
                        </div>

                        {/* Notifications */}
                        <button className="relative p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        {/* Profile */}
                        <div className="relative" ref={profileMenuRef}>
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="flex items-center space-x-3 border-l pl-6 border-gray-100 group"
                            >
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{user?.name || 'Admin'}</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{user?.email || 'JAVAC Admin'}</p>
                                </div>
                                <div className="w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center p-1.5 shadow-sm group-hover:border-blue-100 transition-all">
                                    <img src={logo} alt="Admin" className="w-full h-full object-contain" />
                                </div>
                                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Profile Dropdown */}
                            {showProfileMenu && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 py-2 z-50">
                                    <button
                                        onClick={logout}
                                        className="w-full flex items-center px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                    >
                                        <LogOut className="w-4 h-4 mr-3" />
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
