import { useState } from 'react';
import { Search, Filter, MessageSquare, ThumbsUp, Star, Briefcase, Building2, Clock } from 'lucide-react';
import Button from '../components/Button';
import PostInterviewModal from '../components/PostInterviewModal';
import { mockCommunityPosts } from '../data/mockData';

const CommunityHub = () => {
    const [posts, setPosts] = useState(mockCommunityPosts);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState('All');

    const filters = ['All', 'Investment Banking', 'Consulting', 'Tech', 'Corporate Finance'];

    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);
        filterPosts(term, selectedFilter);
    };

    const handleFilterChange = (filter) => {
        setSelectedFilter(filter);
        filterPosts(searchTerm, filter);
    };

    const filterPosts = (term, filter) => {
        let filtered = mockCommunityPosts;

        if (term) {
            filtered = filtered.filter(post =>
                post.company.toLowerCase().includes(term) ||
                post.role.toLowerCase().includes(term) ||
                post.content.toLowerCase().includes(term)
            );
        }

        if (filter !== 'All') {
            filtered = filtered.filter(post => post.category === filter);
        }

        setPosts(filtered);
    };

    const handleNewPost = (newPost) => {
        setPosts([newPost, ...posts]);
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Community Hub</h1>
                    <p className="text-slate-500">Share interview experiences, get tips, and help others get hired.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Share Experience
                </Button>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search companies, roles, or keywords..."
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => handleFilterChange(filter)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedFilter === filter
                                ? 'bg-blue-700 text-white'
                                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 gap-6">
                {posts.map((post) => (
                    <div key={post.id} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden">
                                    {post.companyLogo ? (
                                        <img src={post.companyLogo} alt={post.company} className="w-full h-full object-contain" />
                                    ) : (
                                        <Building2 className="w-6 h-6 text-slate-400" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{post.role}</h3>
                                    <div className="flex items-center text-sm text-slate-500 gap-2">
                                        <span className="font-medium text-slate-700">{post.company}</span>
                                        <span>•</span>
                                        <span>{post.date}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Difficulty</span>
                                <div className="flex gap-0.5 ml-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <div
                                            key={star}
                                            className={`w-1.5 h-6 rounded-full ${star <= post.difficulty
                                                ? 'bg-red-500'
                                                : 'bg-slate-200'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">Interview Process</h4>
                            <p className="text-slate-600 leading-relaxed mb-4">{post.process}</p>

                            <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">Tips & Questions</h4>
                            <p className="text-slate-600 leading-relaxed">{post.tips}</p>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                            <div className="flex gap-2">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                    {post.category}
                                </span>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                    {post.outcome}
                                </span>
                            </div>
                            <button className="flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors">
                                <ThumbsUp className="w-4 h-4" />
                                <span className="text-sm font-medium">{post.likes} Helpful</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <PostInterviewModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleNewPost}
            />
        </div>
    );
};

export default CommunityHub;
