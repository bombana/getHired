import { useState } from 'react';
import { FileText, MessageSquare } from 'lucide-react';
import CVResourcesGrid from '../components/CVResourcesGrid';
import InterviewSimulator from '../components/InterviewSimulator';

const LearningHub = () => {
    const [activeTab, setActiveTab] = useState('cv');

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-900 mb-3">Learning Hub</h1>
                <p className="text-slate-500 text-lg">
                    Level up your career with our curated resources and interactive tools.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-10">
                <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm inline-flex">
                    <button
                        onClick={() => setActiveTab('cv')}
                        className={`
                            flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200
                            ${activeTab === 'cv'
                                ? 'bg-blue-700 text-white shadow-md shadow-blue-700/20'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            }
                        `}
                    >
                        <FileText className="w-5 h-5 mr-2" />
                        CV Resources
                    </button>
                    <button
                        onClick={() => setActiveTab('interview')}
                        className={`
                            flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200
                            ${activeTab === 'interview'
                                ? 'bg-blue-700 text-white shadow-md shadow-blue-700/20'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            }
                        `}
                    >
                        <MessageSquare className="w-5 h-5 mr-2" />
                        Interview Simulator
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                {activeTab === 'cv' ? <CVResourcesGrid /> : <InterviewSimulator />}
            </div>
        </div>
    );
};

export default LearningHub;
