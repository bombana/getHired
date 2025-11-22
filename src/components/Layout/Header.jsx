import { Menu, Bell, Search } from 'lucide-react';
import AccountMenu from '../AccountMenu';

const Header = ({ onMenuClick }) => {
    return (
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 flex items-center justify-between shadow-sm">
            <div className="flex items-center flex-1">
                <button
                    className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-900 transition-colors"
                    onClick={onMenuClick}
                >
                    <Menu className="h-6 w-6" />
                </button>

                {/* Search Bar (Hidden on mobile for now) */}
                <div className="hidden md:flex items-center ml-4 max-w-md w-full">
                    <div className="relative w-full group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                {/* Notifications */}
                <button className="p-2.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-xl transition-colors relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                {/* Account Menu */}
                <AccountMenu />
            </div>
        </header>
    );
};

export default Header;
