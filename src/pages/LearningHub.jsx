import { useState } from 'react';
import { FileText, MessageSquare, BookOpen } from 'lucide-react';
import CVResourcesGrid from '../components/CVResourcesGrid';
import InterviewSimulator from '../components/InterviewSimulator';
import ArticleCard from '../components/ArticleCard';
import ArticleModal from '../components/ArticleModal';
import { mockArticles } from '../data/mockData';
import usePageHeader from '../hooks/usePageHeader';

const LearningHub = () => {
    const [activeTab, setActiveTab] = useState('articles');
    const [selectedArticle, setSelectedArticle] = useState(null);

    usePageHeader('Learning Hub');

    return (
        <div className="space-y-8 max-w-7xl mx-auto">


            {/* Tabs */}
            <div className="flex justify-center mb-12">
                <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm inline-flex gap-1">
                    <button
                        onClick={() => setActiveTab('articles')}
                        className={`
                            flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-200
                            ${activeTab === 'articles'
                                ? 'bg-blue-700 text-white shadow-lg shadow-blue-700/20'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            }
                        `}
                    >
                        <BookOpen className="w-5 h-5 mr-2" />
                        Interview Guides
                    </button>
                    <button
                        onClick={() => setActiveTab('cv')}
                        className={`
                            flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-200
                            ${activeTab === 'cv'
                                ? 'bg-blue-700 text-white shadow-lg shadow-blue-700/20'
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
                            flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-200
                            ${activeTab === 'interview'
                                ? 'bg-blue-700 text-white shadow-lg shadow-blue-700/20'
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
                {activeTab === 'articles' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockArticles.map((article) => (
                            <ArticleCard
                                key={article.id}
                                article={article}
                                onClick={setSelectedArticle}
                            />
                        ))}
                    </div>
                )}
                {activeTab === 'cv' && <CVResourcesGrid />}
                {activeTab === 'interview' && <InterviewSimulator />}
            </div>

            {/* Article Modal */}
            <ArticleModal
                article={selectedArticle}
                onClose={() => setSelectedArticle(null)}
            />
        </div>
    );
};

export default LearningHub;
