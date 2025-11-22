import { X, MapPin, DollarSign, Clock, Building2, ExternalLink, CheckCircle } from 'lucide-react';
import Button from './Button';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { formatDate, getInitials } from '../utils/helpers';

const JobDetailsModal = ({ job, isOpen, onClose }) => {
    const { saveToTracker, isInTracker } = useAppContext();
    const { addToast } = useToast();
    const isTracked = isInTracker(job?.id);

    if (!isOpen || !job) return null;

    const handleSaveToTracker = () => {
        if (saveToTracker(job)) {
            addToast('Job saved to tracker!', 'success');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                {/* Header */}
                <div className="sticky top-0 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 p-6 flex items-start justify-between z-10">
                    <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center text-2xl font-bold text-slate-800 border border-white/10 overflow-hidden flex-shrink-0">
                            {job.companyLogo && job.companyLogo.startsWith('http') ? (
                                <img src={job.companyLogo} alt={job.company} className="w-12 h-12 object-contain" />
                            ) : (
                                getInitials(job.company)
                            )}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">{job.role}</h2>
                            <div className="flex items-center text-slate-300 mt-1">
                                <Building2 className="w-4 h-4 mr-1" />
                                <span className="font-medium">{job.company}</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <X className="h-6 w-6 text-slate-400 hover:text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 space-y-8">
                    {/* Key Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                            <div className="flex items-center text-slate-400 mb-1">
                                <MapPin className="w-4 h-4 mr-2" />
                                <span className="text-sm">Location</span>
                            </div>
                            <p className="font-semibold text-white">{job.location || 'Multiple Locations'}</p>
                        </div>
                        <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                            <div className="flex items-center text-slate-400 mb-1">
                                <Clock className="w-4 h-4 mr-2" />
                                <span className="text-sm">Opening Date</span>
                            </div>
                            <p className="font-semibold text-white">{job.openingDate || 'Not specified'}</p>
                        </div>
                        <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                            <div className="flex items-center text-slate-400 mb-1">
                                <Clock className="w-4 h-4 mr-2" />
                                <span className="text-sm">Closing Date</span>
                            </div>
                            <p className="font-semibold text-white">{job.closingDate || 'Rolling Basis'}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">About the Role</h3>
                        <p className="text-slate-300 leading-relaxed">
                            {job.description}
                        </p>
                    </div>

                    {/* Requirements */}
                    {job.requirements && job.requirements.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-white mb-3">Requirements</h3>
                            <ul className="space-y-2">
                                {job.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start text-slate-300">
                                        <div className="mt-1.5 mr-3 w-1.5 h-1.5 rounded-full bg-primary-green flex-shrink-0" />
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Tags */}
                    {job.tags && job.tags.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-white mb-3">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {job.tags.map((tag, index) => (
                                    <span key={index} className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-sm font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-slate-900 border-t border-white/10 p-6 flex justify-end space-x-4">
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                    {!isTracked ? (
                        <Button onClick={handleSaveToTracker}>
                            Save to Tracker
                        </Button>
                    ) : (
                        <Button variant="secondary" disabled>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Saved to Tracker
                        </Button>
                    )}
                    <a
                        href={job.applicationLink?.startsWith('http') ? job.applicationLink : `https://app.the-trackr.com/eu-finance/summer-internships${job.applicationLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                    >
                        <Button>
                            Apply Now
                            <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default JobDetailsModal;
