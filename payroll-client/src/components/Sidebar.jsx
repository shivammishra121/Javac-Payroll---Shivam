import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Calendar,
    UserPlus,
    MessageSquare,
    CreditCard,
    Settings,
    FileText,
    LogOut,
    ChevronRight
} from 'lucide-react';
import logo from '../assets/javac.jpg';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        // { name: 'Employee', icon: Users, path: '/people' },
        { name: 'Tutors', icon: GraduationCap, path: '/tutors' },
        // { name: 'Payments', icon: CreditCard, path: '/payments' },
        { name: 'Tutor Slips', icon: FileText, path: '/tutor-payments' },
        { name: 'System', icon: Settings, path: '/system' },
    ];

    return (
        <div className={`${isCollapsed ? 'w-24' : 'w-64'} h-screen bg-[#0f172a] text-gray-400 flex flex-col fixed left-0 top-0 z-50 transition-all duration-300`}>
            {/* Brand / Toggle */}
            <div
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`p-6 flex items-center cursor-pointer hover:bg-[#1e293b] transition-all group ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
                <div className="flex items-center space-x-3 overflow-hidden">
                    <div className="bg-white p-1.5 rounded-xl shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                        <img src={logo} alt="JAVAC" className="h-8 object-contain" />
                    </div>
                    {!isCollapsed && (
                        <div className="whitespace-nowrap animate-in fade-in slide-in-from-left-2">
                            <h1 className="text-white font-black text-lg leading-tight tracking-tight">JAVAC</h1>
                            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Admin Panel</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Menu */}
            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        title={isCollapsed ? item.name : ''}
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-[#f97316] text-white shadow-lg shadow-orange-900/40'
                                : 'hover:bg-[#1e293b] hover:text-white'
                            } ${isCollapsed ? 'justify-center' : ''}`
                        }
                    >
                        <item.icon className={`w-5 h-5 flex-shrink-0 ${!isCollapsed ? 'mr-3' : ''} ${item.hasSubmenu ? 'group-hover:text-white' : ''}`} />
                        {!isCollapsed && <span className="font-medium flex-1 whitespace-nowrap overflow-hidden text-ellipsis">{item.name}</span>}
                        {!isCollapsed && item.hasSubmenu && <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;
