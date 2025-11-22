import { MapPin, DollarSign, Clock, Building2, ChevronRight, CheckCircle, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { formatDate, getInitials } from '../utils/helpers';

const JobCard = ({ job, onClick }) => {
    const { saveToTracker, isInTracker } = useAppContext();
    const { addToast } = useToast();
    const isTracked = isInTracker(job.id);

    const handleSaveToTracker = (e) => {
        e.stopPropagation();
        if (saveToTracker(job)) {
            addToast('Job saved to tracker!', 'success');
        }
    };

    return (
        <div
            onClick={onClick}
            className="group bg-white rounded-xl p-6 relative overflow-hidden cursor-pointer border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
        >
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-xl font-bold text-slate-700 shadow-sm border border-slate-200 group-hover:scale-105 transition-transform overflow-hidden flex-shrink-0">
                            {job.companyLogo && job.companyLogo.startsWith('http') ? (
                                <img
                                    src={job.companyLogo}
                                    alt={job.company}
                                    className="w-10 h-10 object-contain"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                            ) : null}
                            <div className="w-full h-full flex items-center justify-center" style={{ display: job.companyLogo && job.companyLogo.startsWith('http') ? 'none' : 'flex' }}>
                                {getInitials(job.company)}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                                {job.role}
                            </h3>
                            <p className="text-slate-500 font-medium flex items-center text-sm">
                                <Building2 className="w-3.5 h-3.5 mr-1.5" />
                                {job.company}
                            </p>
                        </div>
                    </div>
                    {isTracked && (
                        <span className="bg-emerald-50 text-emerald-600 text-xs font-medium px-2.5 py-1 rounded-full flex items-center border border-emerald-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Tracked
                        </span>
                    )}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                    <span className="inline-flex items-center text-xs text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                        <MapPin className="w-3 h-3 mr-1.5 text-slate-400" />
                        {job.location || 'Multiple Locations'}
                    </span>
                    {job.openingDate && (
                        <span className="inline-flex items-center text-xs text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                            <Clock className="w-3 h-3 mr-1.5 text-slate-400" />
                            Opens: {job.openingDate}
                        </span>
                    )}
                    {job.closingDate && (
                        <span className="inline-flex items-center text-xs text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                            <Clock className="w-3 h-3 mr-1.5 text-slate-400" />
                            Closes: {job.closingDate}
                        </span>
                    )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center space-x-2">
                        {job.postedBy ? (
                            <div className="flex items-center space-x-2" title={`Posted by ${job.postedBy.name}`}>
                                <img
                                    src={job.postedBy.avatar}
                                    alt={job.postedBy.name}
                                    className="w-6 h-6 rounded-full border border-slate-200"
                                />
                                <span className="text-xs text-slate-500">Posted by {job.postedBy.name.split(' ')[0]}</span>
                            </div>
                        ) : (
                            <span className="text-xs text-slate-400">Posted by GetHired</span>
                        )}
                    </div>

                    <div className="flex space-x-2">
                        <button
                            onClick={handleSaveToTracker}
                            disabled={isTracked}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${isTracked
                                ? 'text-slate-400 cursor-not-allowed'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                                }`}
                        >
                            {isTracked ? 'Saved' : 'Save'}
                        </button>
                        <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors flex items-center">
                            Details
                            <ChevronRight className="w-3 h-3 ml-1" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
