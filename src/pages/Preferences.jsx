import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { Save, Bell, Globe } from 'lucide-react';
import usePageHeader from '../hooks/usePageHeader';

const Preferences = () => {
    const { theme, setTheme } = useTheme();
    const { addToast } = useToast();

    usePageHeader('Preferences');

    // We keep this for now in case we need to save other preferences later
    const handleSave = () => {
        addToast('Preferences saved successfully!', 'success');
    };

    return (
        <div className="max-w-4xl mx-auto">


            <div className="space-y-6">
                {/* Notifications (Placeholder) */}
                <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                    <div className="flex items-center mb-6">
                        <Bell className="w-6 h-6 text-purple-500 mr-3" />
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
                            <p className="text-sm text-slate-500">Manage your notification preferences</p>
                        </div>
                    </div>
                    <p className="text-slate-500 text-sm">Coming soon...</p>
                </div>

                {/* Language (Placeholder) */}
                <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                    <div className="flex items-center mb-6">
                        <Globe className="w-6 h-6 text-emerald-500 mr-3" />
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Language & Region</h2>
                            <p className="text-sm text-slate-500">Set your language and regional preferences</p>
                        </div>
                    </div>
                    <p className="text-slate-500 text-sm">Coming soon...</p>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button
                        onClick={handleSave}
                        className="btn-primary flex items-center px-8 py-3"
                    >
                        <Save className="w-5 h-5 mr-2" />
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Preferences;
