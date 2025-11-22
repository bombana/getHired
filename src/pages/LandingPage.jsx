import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, TrendingUp, Target, Zap, Shield, CheckCircle, User, Globe, GraduationCap, Landmark, Building2, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import londonImg from '../assets/london_realistic.png';
import milanImg from '../assets/milan_realistic.png';
import parisImg from '../assets/paris_realistic.png';

const LandingPage = () => {
    const navigate = useNavigate();
    const { guestLogin } = useAuth();
    const { addToast } = useToast();

    const handleGuestLogin = async () => {
        try {
            await guestLogin();
            addToast('Welcome! You are now in Guest Mode.', 'info');
            navigate('/app');
        } catch (error) {
            console.error('Guest login failed:', error);
            addToast('Failed to enter Guest Mode', 'error');
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white overflow-hidden relative" data-theme="dark">
            {/* Vibrant Animated Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                {/* Animated Gradient Mesh with More Colors */}
                <div className="absolute inset-0">
                    {/* Blue-Cyan Orb */}
                    <div
                        className="absolute w-[1000px] h-[1000px] rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, rgba(34, 211, 238, 0.3) 40%, transparent 70%)',
                            filter: 'blur(80px)',
                            animation: 'float 20s ease-in-out infinite',
                            top: '-20%',
                            right: '-10%'
                        }}
                    />

                    {/* Purple-Pink Orb */}
                    <div
                        className="absolute w-[900px] h-[900px] rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, rgba(236, 72, 153, 0.3) 40%, transparent 70%)',
                            filter: 'blur(80px)',
                            animation: 'float 25s ease-in-out infinite reverse',
                            bottom: '-20%',
                            left: '-10%',
                            animationDelay: '5s'
                        }}
                    />

                    {/* Green-Emerald Orb */}
                    <div
                        className="absolute w-[800px] h-[800px] rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4) 0%, rgba(52, 211, 153, 0.25) 40%, transparent 70%)',
                            filter: 'blur(70px)',
                            animation: 'float 30s ease-in-out infinite',
                            top: '50%',
                            left: '30%',
                            animationDelay: '10s'
                        }}
                    />

                    {/* Orange-Yellow Orb */}
                    <div
                        className="absolute w-[700px] h-[700px] rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(251, 146, 60, 0.35) 0%, rgba(252, 211, 77, 0.2) 40%, transparent 70%)',
                            filter: 'blur(70px)',
                            animation: 'float 28s ease-in-out infinite',
                            top: '20%',
                            left: '60%',
                            animationDelay: '15s'
                        }}
                    />
                </div>

                {/* Floating Particles with Colors */}
                <div className="absolute inset-0">
                    {[...Array(50)].map((_, i) => {
                        const colors = ['bg-blue-400/30', 'bg-purple-400/30', 'bg-pink-400/30', 'bg-cyan-400/30', 'bg-emerald-400/30'];
                        const color = colors[i % colors.length];
                        return (
                            <div
                                key={`particle-${i}`}
                                className={`absolute w-1.5 h-1.5 ${color} rounded-full`}
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animation: `particle ${15 + Math.random() * 20}s linear infinite`,
                                    animationDelay: `${Math.random() * 10}s`
                                }}
                            />
                        );
                    })}
                </div>

                {/* Micro Bubbles that fluctuate */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(80)].map((_, i) => (
                        <div
                            key={`bubble-${i}`}
                            className="absolute rounded-full bg-white/10 blur-[1px]"
                            style={{
                                width: `${Math.random() * 15 + 3}px`,
                                height: `${Math.random() * 15 + 3}px`,
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animation: `float ${8 + Math.random() * 15}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 5}s`,
                                opacity: Math.random() * 0.4 + 0.1
                            }}
                        />
                    ))}
                </div>

                {/* Subtle Grid Overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '100px 100px',
                        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)'
                    }}
                />
            </div>

            {/* CSS Animations */}
            <style>{`
                @keyframes float {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                    }
                    33% {
                        transform: translate(30px, -30px) scale(1.1);
                    }
                    66% {
                        transform: translate(-20px, 20px) scale(0.9);
                    }
                }
                
                @keyframes particle {
                    0% {
                        transform: translateY(0) translateX(0);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                        opacity: 0;
                    }
                }
            `}</style>

            {/* Navbar */}
            <nav className="relative z-20 px-6 lg:px-12 py-8 flex justify-between items-center max-w-7xl mx-auto">
                <div></div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleGuestLogin}
                        className="text-slate-300 hover:text-white font-medium text-sm transition-colors"
                    >
                        Continue as Guest
                    </button>
                    <button
                        onClick={() => navigate('/login')}
                        className="px-6 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 transition-all font-semibold text-sm"
                    >
                        Sign In
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 pt-16 pb-24">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
                        <Zap className="w-4 h-4 mr-2" />
                        Your Career, Simplified
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] tracking-tight">
                        Get Hired
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                            Faster
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                        Track applications, discover opportunities, and stay organized throughout your job search journey.
                    </p>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-600/30 hover:shadow-blue-600/50 transition-all hover:scale-105"
                        >
                            Get Started Free
                            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={handleGuestLogin}
                            className="group inline-flex items-center px-10 py-5 bg-white/10 text-white rounded-2xl font-bold text-lg border border-white/10 hover:bg-white/20 transition-all hover:scale-105 backdrop-blur-sm"
                        >
                            <User className="mr-3 w-5 h-5" />
                            Try as Guest
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex items-center justify-center gap-8 mt-12 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span>Free Forever</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span>No Credit Card</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span>Secure & Private</span>
                        </div>
                    </div>
                </div>
            </main>





            {/* Stats Section */}
            <section className="relative z-10 py-24">
                <div className="max-w-6xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">10k+</div>
                            <div className="text-slate-400">Active Jobs</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
                            <div className="text-slate-400">Companies</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">50k+</div>
                            <div className="text-slate-400">Users</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">98%</div>
                            <div className="text-slate-400">Success Rate</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Finance Section */}
            <section className="relative z-10 py-24 bg-slate-800/30">
                <div className="max-w-6xl mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="flex-1">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
                                <TrendingUp className="w-4 h-4 mr-2" />
                                High Impact Careers
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                Master the <span className="text-emerald-400">Finance World</span>
                            </h2>
                            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                                From Investment Banking in London to Private Equity in Zurich.
                                We curate the most prestigious financial roles for ambitious professionals.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {['Investment Banking Analysts', 'Private Equity Associates', 'Hedge Fund Internships'].map((item, i) => (
                                    <li key={i} className="flex items-center text-slate-300">
                                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mr-3">
                                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full opacity-20" />
                            <div className="relative bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl">
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-white">Career Path</h3>
                                        <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                                            <TrendingUp className="w-5 h-5 text-emerald-400" />
                                        </div>
                                    </div>

                                    <div className="relative pl-4 border-l-2 border-emerald-500/20 space-y-6">
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-slate-900" />
                                            <div className="text-sm text-emerald-400 font-medium mb-1">Entry Level</div>
                                            <div className="text-white font-bold">Analyst</div>
                                            <div className="text-xs text-slate-400">0-3 Years</div>
                                        </div>
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-emerald-500/50 ring-4 ring-slate-900" />
                                            <div className="text-sm text-emerald-400/70 font-medium mb-1">Mid Level</div>
                                            <div className="text-white font-bold">Associate</div>
                                            <div className="text-xs text-slate-400">3-6 Years</div>
                                        </div>
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-emerald-500/30 ring-4 ring-slate-900" />
                                            <div className="text-sm text-emerald-400/50 font-medium mb-1">Senior Level</div>
                                            <div className="text-white font-bold">Vice President</div>
                                            <div className="text-xs text-slate-400">6+ Years</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* University Section */}
            <section className="relative z-10 py-24">
                <div className="max-w-6xl mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                        <div className="flex-1">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                                <GraduationCap className="w-4 h-4 mr-2" />
                                Campus to Corporate
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                University <span className="text-blue-400">Internships</span>
                            </h2>
                            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                                Exclusive partnerships with top European universities.
                                Bridge the gap between academic excellence and professional success.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="text-2xl font-bold text-white mb-1">50+</div>
                                    <div className="text-sm text-slate-400">Partner Universities</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="text-2xl font-bold text-white mb-1">100%</div>
                                    <div className="text-sm text-slate-400">Verified Roles</div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full opacity-20" />
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4 mt-8">
                                    <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 shadow-xl">
                                        <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                                            <User className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <div className="font-bold mb-1">Summer Analysts</div>
                                        <div className="text-xs text-slate-400">10-12 Weeks</div>
                                    </div>
                                    <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 shadow-xl">
                                        <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                                            <Target className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div className="font-bold mb-1">Spring Weeks</div>
                                        <div className="text-xs text-slate-400">Insight Programs</div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 shadow-xl">
                                        <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                                            <Zap className="w-5 h-5 text-emerald-400" />
                                        </div>
                                        <div className="font-bold mb-1">Off-Cycle</div>
                                        <div className="text-xs text-slate-400">6 Months</div>
                                    </div>
                                    <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 shadow-xl">
                                        <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                                            <Globe className="w-5 h-5 text-orange-400" />
                                        </div>
                                        <div className="font-bold mb-1">Grad Schemes</div>
                                        <div className="text-xs text-slate-400">Rotational</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* European Opportunities Section */}
            <section className="relative z-10 py-24 bg-slate-800/50 backdrop-blur-sm overflow-hidden">
                {/* Micro Bubbles for City Section */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    {[...Array(40)].map((_, i) => (
                        <div
                            key={`city-bubble-${i}`}
                            className="absolute rounded-full bg-blue-400/10 blur-[1px]"
                            style={{
                                width: `${Math.random() * 12 + 4}px`,
                                height: `${Math.random() * 12 + 4}px`,
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animation: `float ${10 + Math.random() * 15}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 5}s`,
                                opacity: Math.random() * 0.4 + 0.2
                            }}
                        />
                    ))}
                </div>

                <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            European Opportunities. <span className="text-blue-400">Zero Boundaries.</span>
                        </h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            Connect with top-tier companies across Europe's leading capitals.
                            From London's finance to Milan's fashion and Paris's luxury.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* London */}
                        <div
                            onClick={() => navigate('/login')}
                            className="group relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 hover:border-blue-500/50 transition-all duration-300 h-96 cursor-pointer">
                            <div className="absolute inset-0">
                                <img src={londonImg} alt="London" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 relative z-10">
                                <h3 className="text-2xl font-bold mb-2">London, UK</h3>
                                <p className="text-slate-300 mb-4">The global finance capital. Home to investment banks and fintech giants.</p>
                                <div className="flex items-center text-blue-400 font-medium">
                                    <span>View Jobs</span>
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>

                        {/* Milan */}
                        <div
                            onClick={() => navigate('/login')}
                            className="group relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 hover:border-purple-500/50 transition-all duration-300 h-96 cursor-pointer">
                            <div className="absolute inset-0">
                                <img src={milanImg} alt="Milan" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 relative z-10">
                                <h3 className="text-2xl font-bold mb-2">Milan, IT</h3>
                                <p className="text-slate-300 mb-4">The heart of finance and fashion. Where tradition meets innovation.</p>
                                <div className="flex items-center text-purple-400 font-medium">
                                    <span>View Jobs</span>
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>

                        {/* Paris */}
                        <div
                            onClick={() => navigate('/login')}
                            className="group relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 hover:border-emerald-500/50 transition-all duration-300 h-96 cursor-pointer">
                            <div className="absolute inset-0">
                                <img src={parisImg} alt="Paris" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 relative z-10">
                                <h3 className="text-2xl font-bold mb-2">Paris, FR</h3>
                                <p className="text-slate-300 mb-4">A hub for luxury, banking, and strategy. Experience the City of Lights.</p>
                                <div className="flex items-center text-emerald-400 font-medium">
                                    <span>View Jobs</span>
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer - Structure of Websites */}
            <footer className="relative z-10 border-t border-white/5 mt-0 pt-16 pb-8 bg-slate-900">
                <div className="max-w-6xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
                        <div>
                            <h4 className="text-white font-bold mb-6">Product</h4>
                            <ul className="space-y-4 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Testimonials</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6">Resources</h4>
                            <ul className="space-y-4 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-blue-400 transition-colors">CV Builder</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Interview Prep</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Salary Guide</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Community</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6">Legal</h4>
                            <ul className="space-y-4 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Security</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-slate-500 text-sm">© 2025 GetHired. All rights reserved.</p>
                        <div className="flex items-center gap-6">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <span className="sr-only">Twitter</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                </svg>
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <span className="sr-only">GitHub</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <span className="sr-only">LinkedIn</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
