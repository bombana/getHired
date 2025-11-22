import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AlertTriangle, X } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAuth } from '../../context/AuthContext';

const AppLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user } = useAuth();
    const [showGuestBanner, setShowGuestBanner] = useState(true);

    return (
        <div className="min-h-screen h-screen bg-slate-900 flex text-slate-900 font-sans overflow-hidden">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0 relative h-screen overflow-hidden bg-slate-50">
                {/* White Animated Background */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute inset-0 opacity-60">
                        {/* Blue-Cyan Orb - Light Mode */}
                        <div
                            className="absolute w-[1000px] h-[1000px] rounded-full"
                            style={{
                                background: 'radial-gradient(circle, rgba(219, 234, 254, 0.8) 0%, rgba(224, 242, 254, 0.5) 40%, transparent 70%)',
                                filter: 'blur(80px)',
                                animation: 'float 20s ease-in-out infinite',
                                top: '-20%',
                                right: '-10%'
                            }}
                        />

                        {/* Purple-Pink Orb - Light Mode */}
                        <div
                            className="absolute w-[900px] h-[900px] rounded-full"
                            style={{
                                background: 'radial-gradient(circle, rgba(243, 232, 255, 0.8) 0%, rgba(252, 231, 243, 0.5) 40%, transparent 70%)',
                                filter: 'blur(80px)',
                                animation: 'float 25s ease-in-out infinite reverse',
                                bottom: '-20%',
                                left: '-10%',
                                animationDelay: '5s'
                            }}
                        />

                        {/* Green-Emerald Orb - Light Mode */}
                        <div
                            className="absolute w-[800px] h-[800px] rounded-full"
                            style={{
                                background: 'radial-gradient(circle, rgba(209, 250, 229, 0.7) 0%, rgba(236, 253, 245, 0.4) 40%, transparent 70%)',
                                filter: 'blur(70px)',
                                animation: 'float 30s ease-in-out infinite',
                                top: '50%',
                                left: '30%',
                                animationDelay: '10s'
                            }}
                        />
                    </div>

                    {/* Subtle Grid Overlay */}
                    <div
                        className="absolute inset-0 opacity-[0.4]"
                        style={{
                            backgroundImage: `
                                linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)
                            `,
                            backgroundSize: '50px 50px',
                            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)'
                        }}
                    />
                </div>

                {/* CSS Animations */}
                <style>{`
                    @keyframes float {
                        0%, 100% { transform: translate(0, 0) scale(1); }
                        33% { transform: translate(30px, -30px) scale(1.1); }
                        66% { transform: translate(-20px, 20px) scale(0.9); }
                    }
                `}</style>

                <div className="relative z-10 flex flex-col h-full">
                    {/* Guest Banner */}
                    {user?.isGuest && showGuestBanner && (
                        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center justify-between text-sm text-amber-800">
                            <div className="flex items-center">
                                <AlertTriangle className="w-4 h-4 mr-2 text-amber-600" />
                                <span>
                                    <strong>Guest Mode:</strong> Your progress is not saved permanently. Create an account to save your data.
                                </span>
                            </div>
                            <button
                                onClick={() => setShowGuestBanner(false)}
                                className="text-amber-600 hover:text-amber-800 p-1 rounded-full hover:bg-amber-100 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}

                    <Header onMenuClick={() => setIsSidebarOpen(true)} />

                    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scroll-smooth">
                        <div className="max-w-7xl mx-auto">
                            <Outlet />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AppLayout;
