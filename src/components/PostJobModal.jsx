import { useState } from 'react';
import { X, Plus, Minus, Briefcase, MapPin, DollarSign, Link as LinkIcon, FileText, Tag, Globe } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const PostJobModal = ({ isOpen, onClose }) => {
    const { addJob } = useAppContext();
    const { addToast } = useToast();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        role: '',
        company: '',
        companyWebsite: '',
        category: 'Finance',
        roleType: 'Internship',
        location: '',
        salaryRange: '',
        description: '',
        requirements: '',
        applicationLink: '',
        tags: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.role || !formData.company || !formData.applicationLink || !formData.category || !formData.roleType) {
            addToast('Please fill in all required fields', 'error');
            return;
        }

        // Logic to determine logo URL
        let logoUrl = '';
        if (formData.companyWebsite) {
            // Remove protocol and www to get clean domain
            const domain = formData.companyWebsite.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split('/')[0];
            logoUrl = `https://logo.clearbit.com/${domain}`;
        } else if (formData.applicationLink) {
            try {
                const url = new URL(formData.applicationLink);
                logoUrl = `https://logo.clearbit.com/${url.hostname}`;
            } catch (e) {
                // Fallback if invalid URL
                logoUrl = `https://logo.clearbit.com/${formData.company.replace(/\s+/g, '').toLowerCase()}.com`;
            }
        } else {
            logoUrl = `https://logo.clearbit.com/${formData.company.replace(/\s+/g, '').toLowerCase()}.com`;
        }

        const newJob = {
            ...formData,
            requirements: formData.requirements.split('\n').filter(req => req.trim()),
            tags: [formData.category, formData.roleType, ...formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)],
            postedBy: {
                name: user?.name || 'Anonymous',
                avatar: user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'A'}&background=random`
            },
            companyLogo: logoUrl
        };

        addJob(newJob);
        addToast('Job posted successfully!', 'success');
        onClose();

        setFormData({
            role: '',
            company: '',
            companyWebsite: '',
            category: 'Finance',
            roleType: 'Internship',
            location: '',
            salaryRange: '',
            description: '',
            requirements: '',
            applicationLink: '',
            tags: ''
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/10 bg-slate-900/95 backdrop-blur-xl">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Post a New Job</h2>
                        <p className="text-slate-400 text-sm mt-1">Share an opportunity with the community</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center">
                                <Briefcase className="w-4 h-4 mr-2 text-blue-400" />
                                Job Title *
                            </label>
                            <input
                                type="text"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="input-field w-full"
                                placeholder="e.g. Senior Frontend Dev"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center">
                                <Briefcase className="w-4 h-4 mr-2 text-purple-400" />
                                Company *
                            </label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                className="input-field w-full"
                                placeholder="e.g. TechCorp"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 flex items-center">
                            <Globe className="w-4 h-4 mr-2 text-cyan-400" />
                            Company Website (for logo)
                        </label>
                        <input
                            type="text"
                            name="companyWebsite"
                            value={formData.companyWebsite}
                            onChange={handleChange}
                            className="input-field w-full"
                            placeholder="e.g. techcorp.com"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center">
                                <Tag className="w-4 h-4 mr-2 text-pink-400" />
                                Category *
                            </label>
                            <div className="relative">
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="input-field w-full appearance-none"
                                    required
                                >
                                    <option value="Finance">Finance</option>
                                    <option value="Technology">Technology</option>
                                    <option value="Consulting">Consulting</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Product">Product</option>
                                    <option value="Design">Design</option>
                                    <option value="Sales">Sales</option>
                                    <option value="Other">Other</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center">
                                <Briefcase className="w-4 h-4 mr-2 text-orange-400" />
                                Role Type *
                            </label>
                            <div className="relative">
                                <select
                                    name="roleType"
                                    value={formData.roleType}
                                    onChange={handleChange}
                                    className="input-field w-full appearance-none"
                                    required
                                >
                                    <option value="Internship">Internship</option>
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Graduate Program">Graduate Program</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center">
                                <MapPin className="w-4 h-4 mr-2 text-emerald-400" />
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="input-field w-full"
                                placeholder="e.g. Remote, New York"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2 text-yellow-400" />
                                Salary Range
                            </label>
                            <input
                                type="text"
                                name="salaryRange"
                                value={formData.salaryRange}
                                onChange={handleChange}
                                className="input-field w-full"
                                placeholder="e.g. $120k - $150k"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 flex items-center">
                            <FileText className="w-4 h-4 mr-2 text-slate-400" />
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="input-field w-full resize-none"
                            placeholder="Describe the role and responsibilities..."
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 flex items-center">
                            <FileText className="w-4 h-4 mr-2 text-slate-400" />
                            Requirements (one per line)
                        </label>
                        <textarea
                            name="requirements"
                            value={formData.requirements}
                            onChange={handleChange}
                            rows="4"
                            className="input-field w-full resize-none"
                            placeholder="- React experience&#10;- TypeScript knowledge"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 flex items-center">
                            <Tag className="w-4 h-4 mr-2 text-pink-400" />
                            Tags (comma separated)
                        </label>
                        <input
                            type="text"
                            name="tags"
                            value={formData.tags}
                            onChange={handleChange}
                            className="input-field w-full"
                            placeholder="React, Remote, Senior"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 flex items-center">
                            <LinkIcon className="w-4 h-4 mr-2 text-blue-400" />
                            Application Link *
                        </label>
                        <input
                            type="url"
                            name="applicationLink"
                            value={formData.applicationLink}
                            onChange={handleChange}
                            className="input-field w-full"
                            placeholder="https://..."
                            required
                        />
                    </div>

                    <div className="flex justify-end space-x-3 pt-6 border-t border-white/10">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn-primary"
                        >
                            Post Job
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PostJobModal;
