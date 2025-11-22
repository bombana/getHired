import { useState, useMemo } from 'react';
import { Search, Filter, Plus, MapPin, Briefcase, X, Building2, Globe } from 'lucide-react';
import JobCard from '../components/JobCard';
import JobDetailsModal from '../components/JobDetailsModal';
import PostJobModal from '../components/PostJobModal';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const JobBoard = () => {
    const { jobs, selectedJob, setSelectedJob } = useAppContext();
    const { user } = useAuth();
    const { addToast } = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [isPostModalOpen, setIsPostModalOpen] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    // Filter states
    const [filters, setFilters] = useState({
        locationType: [], // 'Remote', 'On-site', 'Hybrid'
        jobType: [], // 'Full-time', 'Contract', 'Internship'
        city: '',
        category: ''
    });

    // Extract unique categories from tags for the dropdown
    const categories = useMemo(() => {
        const allTags = jobs.flatMap(job => job.tags);
        return [...new Set(allTags)].sort();
    }, [jobs]);

    const toggleFilter = (category, value) => {
        setFilters(prev => {
            const current = prev[category];
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            return { ...prev, [category]: updated };
        });
    };

    const handleInputChange = (field, value) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const handlePostJob = () => {
        if (user?.isGuest) {
            addToast('Please create an account to post job opportunities', 'error');
            return;
        }
        setIsPostModalOpen(true);
    };

    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
            // Search term filter
            const matchesSearch =
                job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

            if (!matchesSearch) return false;

            // Location Type filter
            if (filters.locationType.length > 0) {
                const locationMatch = filters.locationType.some(type =>
                    job.location.toLowerCase().includes(type.toLowerCase()) ||
                    job.tags.some(tag => tag.toLowerCase().includes(type.toLowerCase()))
                );
                if (!locationMatch) return false;
            }

            // Job Type filter
            if (filters.jobType.length > 0) {
                const jobTypeMatch = filters.jobType.some(type => {
                    if (type === 'Internship') return job.tags.some(t => t.toLowerCase().includes('intern'));
                    if (type === 'Contract') return job.tags.some(t => t.toLowerCase().includes('contract'));
                    return true; // Default to showing everything else for Full-time
                });
                if (!jobTypeMatch) return false;
            }

            // City filter
            if (filters.city) {
                if (!job.location.toLowerCase().includes(filters.city.toLowerCase())) {
                    return false;
                }
            }

            // Category filter
            if (filters.category) {
                if (!job.tags.includes(filters.category)) {
                    return false;
                }
            }

            return true;
        });
    }, [jobs, searchTerm, filters]);

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Community Job Board</h1>
                    <p className="text-slate-500 mt-2">
                        Discover <span className="text-blue-700 font-semibold">{jobs.length}</span> active opportunities shared by the community
                    </p>
                </div>
                <button
                    onClick={handlePostJob}
                    className="btn-primary flex items-center justify-center shadow-lg shadow-blue-700/20"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Post a Job
                </button>
            </div>

            {/* Search and Filter */}
            <div className="space-y-4">
                <div className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col md:flex-row gap-4 shadow-sm">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search by role, company, or tags..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 transition-all placeholder:text-slate-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center justify-center px-6 py-3 rounded-xl font-medium transition-all duration-200 border ${showFilters
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        <Filter className="w-5 h-5 mr-2" />
                        Filters
                        {(filters.locationType.length > 0 || filters.jobType.length > 0 || filters.city || filters.category) && (
                            <span className="ml-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {filters.locationType.length + filters.jobType.length + (filters.city ? 1 : 0) + (filters.category ? 1 : 0)}
                            </span>
                        )}
                    </button>
                </div>

                {/* Expanded Filters */}
                {showFilters && (
                    <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {/* Location Type */}
                            <div>
                                <h3 className="text-slate-900 font-semibold mb-4 flex items-center">
                                    <Globe className="w-4 h-4 mr-2 text-blue-600" />
                                    Location Type
                                </h3>
                                <div className="space-y-2">
                                    {['Remote', 'On-site', 'Hybrid'].map(type => (
                                        <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.locationType.includes(type)
                                                ? 'bg-emerald-600 border-emerald-600'
                                                : 'border-slate-300 group-hover:border-slate-400 bg-white'
                                                }`}>
                                                {filters.locationType.includes(type) && <X className="w-3 h-3 text-white" />}
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={filters.locationType.includes(type)}
                                                onChange={() => toggleFilter('locationType', type)}
                                            />
                                            <span className={filters.locationType.includes(type) ? 'text-slate-900 font-medium' : 'text-slate-500 group-hover:text-slate-700'}>
                                                {type}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Job Type */}
                            <div>
                                <h3 className="text-slate-900 font-semibold mb-4 flex items-center">
                                    <Briefcase className="w-4 h-4 mr-2 text-purple-500" />
                                    Job Type
                                </h3>
                                <div className="space-y-2">
                                    {['Full-time', 'Contract', 'Internship'].map(type => (
                                        <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.jobType.includes(type)
                                                ? 'bg-blue-700 border-blue-700'
                                                : 'border-slate-300 group-hover:border-slate-400 bg-white'
                                                }`}>
                                                {filters.jobType.includes(type) && <X className="w-3 h-3 text-white" />}
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={filters.jobType.includes(type)}
                                                onChange={() => toggleFilter('jobType', type)}
                                            />
                                            <span className={filters.jobType.includes(type) ? 'text-slate-900 font-medium' : 'text-slate-500 group-hover:text-slate-700'}>
                                                {type}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* City & Category */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-slate-900 font-semibold mb-4 flex items-center">
                                        <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                                        City
                                    </h3>
                                    <input
                                        type="text"
                                        placeholder="e.g. London, New York"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
                                        value={filters.city}
                                        onChange={(e) => handleInputChange('city', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <h3 className="text-slate-900 font-semibold mb-4 flex items-center">
                                        <Building2 className="w-4 h-4 mr-2 text-orange-500" />
                                        Category
                                    </h3>
                                    <select
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
                                        value={filters.category}
                                        onChange={(e) => handleInputChange('category', e.target.value)}
                                    >
                                        <option value="">All Categories</option>
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Jobs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map(job => (
                    <JobCard
                        key={job.id}
                        job={job}
                        onClick={() => setSelectedJob(job)}
                    />
                ))}
            </div>

            {/* Empty State */}
            {filteredJobs.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm">
                    <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-slate-100">
                        <Search className="w-10 h-10 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No jobs found</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        We couldn't find any jobs matching your search. Try adjusting your filters or post a new opportunity!
                    </p>
                </div>
            )}

            {/* Modals */}
            <JobDetailsModal
                job={selectedJob}
                isOpen={!!selectedJob}
                onClose={() => setSelectedJob(null)}
            />

            <PostJobModal
                isOpen={isPostModalOpen}
                onClose={() => setIsPostModalOpen(false)}
            />
        </div>
    );
};

export default JobBoard;
