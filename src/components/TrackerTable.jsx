import React from 'react';
import { Edit2, Trash2, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/helpers';

const TrackerTable = ({ entries, onEdit, onDelete }) => {
    // Function to generate a consistent color based on company name
    const getCompanyColor = (name) => {
        const colors = [
            'bg-blue-500', 'bg-purple-500', 'bg-emerald-500', 'bg-indigo-500',
            'bg-rose-500', 'bg-amber-500', 'bg-cyan-500', 'bg-pink-500'
        ];
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return colors[Math.abs(hash) % colors.length];
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider bg-slate-50/50">
                        <th className="p-6 font-semibold">Company</th>
                        <th className="p-6 font-semibold">Role</th>
                        <th className="p-6 font-semibold">Status</th>
                        <th className="p-6 font-semibold hidden md:table-cell">Date Applied</th>
                        <th className="p-6 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {entries.map((entry) => (
                        <tr
                            key={entry.id}
                            className="hover:bg-slate-50 transition-colors group cursor-pointer"
                            onClick={() => onEdit(entry)}
                        >
                            <td className="p-6">
                                <div className="flex items-center space-x-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-sm overflow-hidden ${!entry.companyLogo ? getCompanyColor(entry.company) : 'bg-white border border-slate-200'}`}>
                                        {entry.companyLogo ? (
                                            <img
                                                src={entry.companyLogo}
                                                alt={entry.company}
                                                className="w-full h-full object-contain p-1"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.style.display = 'none';
                                                    e.target.parentElement.classList.add(getCompanyColor(entry.company));
                                                    e.target.parentElement.classList.remove('bg-white', 'border', 'border-slate-200');
                                                    e.target.parentElement.innerText = entry.company.substring(0, 2).toUpperCase();
                                                }}
                                            />
                                        ) : (
                                            entry.company.substring(0, 2).toUpperCase()
                                        )}
                                    </div>
                                    <div>
                                        <span className="font-bold text-slate-900 text-lg block">{entry.company}</span>
                                        <span className="text-slate-500 text-sm md:hidden">{entry.position}</span>
                                    </div>
                                </div>
                            </td>
                            <td className="p-6 text-slate-700 font-medium text-base hidden md:table-cell">
                                {entry.position}
                            </td>
                            <td className="p-6">
                                <StatusBadge status={entry.status} />
                            </td>
                            <td className="p-6 text-slate-500 text-sm hidden md:table-cell">
                                {formatDate(entry.dateApplied)}
                            </td>
                            <td className="p-6 text-right">
                                <div className="flex items-center justify-end space-x-2">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onEdit(entry); }}
                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group-hover:bg-white border border-transparent group-hover:border-slate-200 group-hover:shadow-sm"
                                        title="View Details"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onDelete(entry.id); }}
                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TrackerTable;
