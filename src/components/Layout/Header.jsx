import { Menu, Bell } from 'lucide-react';
import AccountMenu from '../AccountMenu';
import { useHeaderState } from '../../context/HeaderContext';

const Header = ({ onMenuClick }) => {
    const headerConfig = useHeaderState();
    const { title, actions } = headerConfig;

    return (
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 flex items-center justify-between shadow-sm">
            <div className="flex items-center flex-1 gap-4">
                <button
                    className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-900 transition-colors"
                    onClick={onMenuClick}
                >
                    <Menu className="h-6 w-6" />
                </button>

                {/* Dynamic Page Title & Actions */}
                <div className="flex items-center justify-between w-full mr-4">
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 truncate">
                        {title}
                    </h1>

                    {actions && (
                        <div className="flex items-center gap-3">
                            {actions}
                        </div>
                    )}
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
