import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import TrackerTable from '../components/TrackerTable';
import EditTrackerModal from '../components/EditTrackerModal';
import {
    Plus,
    Briefcase,
    CheckCircle,
    Clock,
    XCircle,
    Download,
    ChevronDown,
    ChevronUp,
    TrendingUp,
    Calendar,
    Target,
    Award
} from 'lucide-react';
import { exportToExcel } from '../utils/excelExport';

const ApplicationTracker = () => {
    const { trackerEntries, deleteTrackerEntry } = useAppContext();
    const { addToast } = useToast();

    const [selectedEntry, setSelectedEntry] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    // Sorting controls
    const [sortKey, setSortKey] = useState('dateApplied');
    const [sortDirection, setSortDirection] = useState('desc');

    const toggleDirection = () => {
        setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    };

    const sortedEntries = [...trackerEntries].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    // Stats
    const total = trackerEntries.length;
    const applied = trackerEntries.filter((e) => e.status === 'applied').length;
    const interviewing = trackerEntries.filter((e) => e.status === 'interviewing').length;
    const offers = trackerEntries.filter((e) => e.status === 'offer').length;
    const rejected = trackerEntries.filter((e) => e.status === 'rejected').length;

    // Calculate success rate (interviews / applications)
    const successRate = total > 0 ? Math.round((interviewing + offers) / total * 100) : 0;

    const handleEdit = (entry) => {
        setSelectedEntry(entry);
        setIsEditModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this application?')) {
            deleteTrackerEntry(id);
        }
    };

    const handleAddNew = () => {
        setSelectedEntry(null);
        setIsEditModalOpen(true);
    };

    const handleExportToExcel = async () => {
        try {
            const filename = await exportToExcel(trackerEntries, 'job-applications');
            addToast(`Exported to ${filename}`, 'success');
        } catch (error) {
            console.error('Export error:', error);
            addToast('Failed to export applications', 'error');
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 tracking-tight">My Trackr</h1>
                    <p className="text-slate-500 mt-2 text-lg">Monitor your application progress and success rate.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleAddNew}
                        className="btn-primary flex items-center justify-center shadow-lg shadow-blue-500/20 px-6 py-3"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Add New
                    </button>
                    <button
                        onClick={handleExportToExcel}
                        className="bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-all duration-200 flex items-center justify-center px-6 py-3 shadow-sm"
                    >
                        <Download className="w-5 h-5 mr-2" />
                        Export
                    </button>
                </div>
            </div>

            {/* Modern Stats Dashboard - Compact Version */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Total Applications */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300">
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Total</p>
                        <h3 className="text-2xl font-bold text-slate-900">{total}</h3>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg">
                        <Briefcase className="w-5 h-5 text-blue-600" />
                    </div>
                </div>

                {/* Active Pipeline */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300">
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Active</p>
                        <h3 className="text-2xl font-bold text-slate-900">{applied + interviewing}</h3>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg">
                        <Target className="w-5 h-5 text-purple-600" />
                    </div>
                </div>

                {/* Success Rate */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300">
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Success Rate</p>
                        <h3 className="text-2xl font-bold text-slate-900">{successRate}%</h3>
                    </div>
                    <div className="p-2 bg-emerald-50 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                    </div>
                </div>

                {/* Offers */}
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-xl shadow-lg flex items-center justify-between text-white group hover:shadow-xl transition-all duration-300">
                    <div>
                        <p className="text-emerald-100 text-xs font-medium uppercase tracking-wider mb-1">Offers</p>
                        <h3 className="text-2xl font-bold text-white">{offers}</h3>
                    </div>
                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                        <Award className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                {/* Toolbar */}
                <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
                    <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                        <Calendar className="w-5 h-5 mr-2 text-blue-500" />
                        Recent Activity
                    </h2>

                    <div className="flex items-center gap-3 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                        <span className="text-sm text-slate-500 px-3">Sort by:</span>
                        <select
                            value={sortKey}
                            onChange={(e) => setSortKey(e.target.value)}
                            className="bg-transparent text-slate-700 text-sm focus:outline-none cursor-pointer py-1 font-medium"
                        >
                            <option value="dateApplied">Date Applied</option>
                            <option value="company">Company</option>
                            <option value="position">Role</option>
                            <option value="status">Status</option>
                        </select>
                        <button
                            onClick={toggleDirection}
                            className="p-1 hover:bg-slate-100 rounded-md transition-colors text-slate-400 hover:text-slate-700"
                            title={sortDirection === 'asc' ? "Oldest first" : "Newest first"}
                        >
                            {sortDirection === 'asc' ? (
                                <ChevronUp className="w-4 h-4" />
                            ) : (
                                <ChevronDown className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Table */}
                {sortedEntries.length > 0 ? (
                    <TrackerTable
                        entries={sortedEntries}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ) : (
                    <div className="p-16 text-center">
                        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-slate-200">
                            <Briefcase className="w-10 h-10 text-slate-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">No applications yet</h3>
                        <p className="text-slate-500 max-w-md mx-auto mb-8">
                            Start tracking your job search journey. Add your first application to see insights here.
                        </p>
                        <button
                            onClick={handleAddNew}
                            className="btn-primary inline-flex items-center"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Add First Application
                        </button>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            <EditTrackerModal
                entry={selectedEntry}
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setSelectedEntry(null);
                }}
            />
        </div>
    );
};

export default ApplicationTracker;
