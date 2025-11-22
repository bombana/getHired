import { useState, useEffect } from 'react';
import { X, Save, Trash2, Calendar, DollarSign, MapPin, Link as LinkIcon, FileText, Briefcase, Layout, Clock, AlignLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import ApplicationSteps from './ApplicationSteps';

const EditTrackerModal = ({ entry, isOpen, onClose }) => {
    const { updateTrackerEntry, deleteTrackerEntry, addTrackerEntry } = useAppContext();
    const { addToast } = useToast();
    const [activeTab, setActiveTab] = useState('overview');

    const [formData, setFormData] = useState({
        company: '',
        position: '',
        status: 'saved',
        dateApplied: '',
        salary: '',
        location: '',
        applicationLink: '',
        nextStep: '',
        notes: '',
        applicationSteps: []
    });

    useEffect(() => {
        if (entry) {
            setFormData({
                company: entry.company || '',
                position: entry.position || '',
                status: entry.status || 'applied',
                dateApplied: entry.dateApplied || '',
                salary: entry.salary || '',
                location: entry.location || '',
                applicationLink: entry.applicationLink || '',
                nextStep: entry.nextStep || '',
                notes: entry.notes || '',
                applicationSteps: entry.applicationSteps || []
            });
        } else {
            // Reset for new entry
            const today = new Date().toISOString().split('T')[0];
            setFormData({
                company: '',
                position: '',
                status: 'saved',
                dateApplied: today,
                salary: '',
                location: '',
                applicationLink: '',
                nextStep: '',
                notes: '',
                applicationSteps: []
            });
        }
        setActiveTab('overview');
    }, [entry, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (entry) {
            updateTrackerEntry(entry.id, formData);
            addToast('Application updated successfully', 'success');
        } else {
            addTrackerEntry(formData);
            addToast('Application added successfully', 'success');
        }
        onClose();
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this application?')) {
            deleteTrackerEntry(entry.id);
            addToast('Application deleted', 'info');
            onClose();
        }
    };

    const handleUpdateSteps = (updatedSteps) => {
        setFormData(prev => ({ ...prev, applicationSteps: updatedSteps }));
    };

    const TabButton = ({ id, label, icon: Icon }) => (
        <button
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex items-center px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
        >
            <Icon className="w-4 h-4 mr-2" />
            {label}
        </button>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-white rounded-t-2xl">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            {entry ? 'Edit Application' : 'Add Application'}
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            {formData.company ? `${formData.position} at ${formData.company}` : 'Track a new job opportunity'}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex px-6 border-b border-slate-200 bg-slate-50">
                    <TabButton id="overview" label="Overview" icon={Layout} />
                    <TabButton id="timeline" label="Timeline" icon={Clock} />
                    <TabButton id="notes" label="Notes" icon={AlignLeft} />
                </div>

                {/* Content */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'overview' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                            {/* Job Details Section */}
                            <div>
                                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                                    Job Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 flex items-center">
                                            <Briefcase className="w-4 h-4 mr-2 text-blue-500" />
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="input-field-light w-full font-semibold text-slate-900"
                                            placeholder="e.g. Google"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 flex items-center">
                                            <Briefcase className="w-4 h-4 mr-2 text-purple-500" />
                                            Position Title
                                        </label>
                                        <input
                                            type="text"
                                            name="position"
                                            value={formData.position}
                                            onChange={handleChange}
                                            className="input-field-light w-full font-semibold text-slate-900"
                                            placeholder="e.g. Software Engineer"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 flex items-center">
                                            <MapPin className="w-4 h-4 mr-2 text-red-500" />
                                            Location
                                        </label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            className="input-field-light w-full"
                                            placeholder="e.g. Remote / London"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 flex items-center">
                                            <DollarSign className="w-4 h-4 mr-2 text-yellow-500" />
                                            Salary Range
                                        </label>
                                        <input
                                            type="text"
                                            name="salary"
                                            value={formData.salary}
                                            onChange={handleChange}
                                            className="input-field-light w-full"
                                            placeholder="e.g. $120k - $150k"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-700 flex items-center">
                                            <LinkIcon className="w-4 h-4 mr-2 text-blue-500" />
                                            Job Posting Link
                                        </label>
                                        <input
                                            type="text"
                                            name="applicationLink"
                                            value={formData.applicationLink}
                                            onChange={handleChange}
                                            className="input-field-light w-full text-blue-600"
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Application Status Section */}
                            <div>
                                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                                    Application Status
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Current Status</label>
                                        <div className="relative">
                                            <select
                                                name="status"
                                                value={formData.status}
                                                onChange={handleChange}
                                                className="input-field-light w-full appearance-none font-medium"
                                            >
                                                <option value="saved">Saved</option>
                                                <option value="applied">Applied</option>
                                                <option value="interviewing">Interviewing</option>
                                                <option value="offer">Offer Received</option>
                                                <option value="rejected">Rejected</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 flex items-center">
                                            <Calendar className="w-4 h-4 mr-2 text-emerald-500" />
                                            Date Applied
                                        </label>
                                        <input
                                            type="date"
                                            name="dateApplied"
                                            value={formData.dateApplied}
                                            onChange={handleChange}
                                            className="input-field-light w-full"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-700">Next Steps / Action Items</label>
                                        <input
                                            type="text"
                                            name="nextStep"
                                            value={formData.nextStep}
                                            onChange={handleChange}
                                            className="input-field-light w-full border-blue-200 bg-blue-50/50 focus:bg-white"
                                            placeholder="e.g. Prepare for technical interview on Monday..."
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'timeline' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                                <h3 className="text-lg font-medium text-slate-900 mb-2">Application Timeline</h3>
                                <p className="text-slate-500 text-sm mb-4">Track each stage of your interview process.</p>
                                <ApplicationSteps
                                    steps={formData.applicationSteps}
                                    onUpdateSteps={handleUpdateSteps}
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'notes' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300 h-full">
                            <div className="space-y-2 h-full flex flex-col">
                                <label className="text-sm font-medium text-slate-700 flex items-center">
                                    <FileText className="w-4 h-4 mr-2 text-slate-400" />
                                    Detailed Notes
                                </label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    className="input-field-light w-full resize-none flex-1 min-h-[300px] p-4 leading-relaxed"
                                    placeholder="Add detailed notes about the application process, interview questions, people you met, feedback received, etc."
                                />
                            </div>
                        </div>
                    )}
                </form>

                {/* Footer */}
                <div className="flex justify-between items-center p-6 border-t border-slate-200 bg-white rounded-b-2xl">
                    {entry ? (
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="flex items-center px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                        </button>
                    ) : (
                        <div></div>
                    )}
                    <div className="flex space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="btn-primary flex items-center px-6"
                        >
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditTrackerModal;
