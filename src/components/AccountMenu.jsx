import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, HelpCircle, LogOut, ChevronDown, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AccountMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const menuItems = [
        ...(user?.isGuest ? [
            {
                icon: UserPlus,
                label: 'Register',
                onClick: () => {
                    logout();
                    navigate('/login');
                    setIsOpen(false);
                },
                className: 'text-blue-600 hover:bg-blue-50'
            }
        ] : [
            {
                icon: User,
                label: 'Account Settings',
                onClick: () => {
                    navigate('/app/account');
                    setIsOpen(false);
                }
            }
        ]),
        {
            icon: Settings,
            label: 'Preferences',
            onClick: () => {
                navigate('/app/preferences');
                setIsOpen(false);
            }
        },
        {
            icon: HelpCircle,
            label: 'Help & Support',
            onClick: () => {
                // Future: Navigate to help page
                setIsOpen(false);
            }
        },
        {
            icon: LogOut,
            label: 'Sign Out',
            onClick: () => {
                logout();
                setIsOpen(false);
            },
            danger: true
        }
    ];

    if (user?.isGuest) {
        return (
            <button
                onClick={() => {
                    logout();
                    navigate('/login');
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl transition-colors font-medium text-sm shadow-sm shadow-blue-700/20"
            >
                <LogOut className="w-4 h-4" />
                <span>Sign In</span>
            </button>
        );
    }

    return (
        <div className="relative" ref={menuRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-3 pl-4 border-l border-slate-200 hover:bg-slate-50 rounded-xl transition-colors p-2 -mr-2"
            >
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-slate-700">{user?.name}</p>
                    <p className="text-xs text-slate-500">{user?.email}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 shadow-md shadow-blue-500/20">
                    <img
                        src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random`}
                        alt="Profile"
                        className="w-full h-full rounded-[10px] object-cover bg-white"
                    />
                </div>
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                    {/* User Info */}
                    <div className="p-4 border-b border-slate-100">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5">
                                <img
                                    src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random`}
                                    alt="Profile"
                                    className="w-full h-full rounded-[10px] object-cover bg-white"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
                                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                        {menuItems.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={index}
                                    onClick={item.onClick}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 transition-colors ${item.className || (item.danger
                                        ? 'text-red-500 hover:bg-red-50'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900')
                                        }`}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span className="text-sm font-medium">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccountMenu;
