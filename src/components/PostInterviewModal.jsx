import { useState } from 'react';
import { X, Building2, Briefcase, Star, AlertCircle } from 'lucide-react';
import Button from './Button';

const PostInterviewModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        category: 'Investment Banking',
        process: '',
        tips: '',
        difficulty: 3,
        outcome: 'Offer Received',
        companyWebsite: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        // Generate logo URL (reuse logic from PostJobModal)
        let logoUrl = null;
        if (formData.companyWebsite) {
            const domain = formData.companyWebsite.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
            logoUrl = `https://logo.clearbit.com/${domain}`;
        } else {
            logoUrl = `https://logo.clearbit.com/${formData.company.toLowerCase().replace(/\s+/g, '')}.com`;
        }

        const newPost = {
            id: Date.now(),
            ...formData,
            companyLogo: logoUrl,
            date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' }),
            likes: 0
        };

        onSubmit(newPost);
        onClose();
        setFormData({
            company: '',
            role: '',
            category: 'Investment Banking',
            process: '',
            tips: '',
            difficulty: 3,
            outcome: 'Offer Received',
            companyWebsite: ''
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                    <h2 className="text-xl font-bold text-slate-900">Share Interview Experience</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    required
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                    placeholder="e.g. Goldman Sachs"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Role Applied For</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    required
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                    placeholder="e.g. IB Analyst Intern"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Company Website (Optional)</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                            placeholder="e.g. goldmansachs.com (for logo)"
                            value={formData.companyWebsite}
                            onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                            <select
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option>Investment Banking</option>
                                <option>Consulting</option>
                                <option>Tech</option>
                                <option>Corporate Finance</option>
                                <option>Asset Management</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Outcome</label>
                            <select
                                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                value={formData.outcome}
                                onChange={(e) => setFormData({ ...formData, outcome: e.target.value })}
                            >
                                <option>Offer Received</option>
                                <option>Rejected</option>
                                <option>Withdrew</option>
                                <option>Pending</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Difficulty Rating (1-5)</label>
                        <div className="flex gap-4 items-center">
                            {[1, 2, 3, 4, 5].map((rating) => (
                                <button
                                    key={rating}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, difficulty: rating })}
                                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all ${formData.difficulty === rating
                                        ? 'bg-blue-700 text-white shadow-lg shadow-blue-700/30 scale-110'
                                        : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                                        }`}
                                >
                                    {rating}
                                </button>
                            ))}
                            <span className="text-sm text-slate-500 ml-2">
                                {formData.difficulty === 1 ? 'Very Easy' :
                                    formData.difficulty === 2 ? 'Easy' :
                                        formData.difficulty === 3 ? 'Average' :
                                            formData.difficulty === 4 ? 'Hard' : 'Very Hard'}
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Interview Process</label>
                        <textarea
                            required
                            rows={4}
                            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
                            placeholder="Describe the rounds, timeline, and overall experience..."
                            value={formData.process}
                            onChange={(e) => setFormData({ ...formData, process: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Tips & Questions Asked</label>
                        <textarea
                            required
                            rows={3}
                            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
                            placeholder="What technical questions did they ask? Any advice for future candidates?"
                            value={formData.tips}
                            onChange={(e) => setFormData({ ...formData, tips: e.target.value })}
                        />
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
                        <Button type="submit">Post Experience</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PostInterviewModal;
