import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, GraduationCap, X, LogOut, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
    const { logout } = useAuth();

    const navigation = [
        { name: 'Job Board', href: '/app/jobs', icon: Briefcase },
        { name: 'My Tracker', href: '/app/tracker', icon: LayoutDashboard },
        { name: 'Learning Hub', href: '/app/learning', icon: GraduationCap },
        { name: 'Community', href: '/app/community', icon: Users },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 
        bg-slate-900/95 backdrop-blur-xl border-r border-white/10
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
                {/* Logo Area */}
                <div className="h-20 flex items-center px-8 border-b border-white/10">
                    <NavLink to="/" className="flex items-center space-x-3 group">
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-indigo-300 transition-all">
                            GetHired
                        </span>
                    </NavLink>
                    <button
                        className="ml-auto lg:hidden text-slate-400 hover:text-white transition-colors"
                        onClick={onClose}
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-2 mt-4">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={item.href}
                                onClick={onClose}
                                className={({ isActive }) => `
                  flex items-center px-4 py-3.5 text-sm font-medium rounded-xl transition-all duration-200 group
                  ${isActive
                                        ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/20 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-900/20'
                                        : 'text-slate-300 hover:bg-white/5 hover:text-slate-100'
                                    }
                `}
                            >
                                <Icon className={`mr-3 h-5 w-5 transition-colors ${({ isActive }) => isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                                    }`} />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Bottom Actions */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
                    <button
                        onClick={logout}
                        className="flex items-center w-full px-4 py-3 text-sm font-medium text-slate-300 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200"
                    >
                        <LogOut className="mr-3 h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
