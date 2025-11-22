import React, { useState } from 'react';
import { Plus, Edit2, Trash2, CheckCircle, Clock } from 'lucide-react';

// Utility to generate a unique ID for steps
const generateStepId = () => `step-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

/**
 * ApplicationSteps component renders a timeline of steps for a job application.
 * Users can add, edit, delete, and mark steps as completed.
 */
const ApplicationSteps = ({ steps = [], onUpdateSteps }) => {
    const [localSteps, setLocalSteps] = useState(steps);
    const [newStep, setNewStep] = useState({ title: '', date: '', notes: '' });

    // Sync local state when parent updates
    React.useEffect(() => {
        setLocalSteps(steps);
    }, [steps]);

    const handleAddStep = () => {
        if (!newStep.title) return;
        const step = {
            id: generateStepId(),
            title: newStep.title,
            date: newStep.date || new Date().toISOString().split('T')[0],
            status: 'scheduled', // scheduled | completed | cancelled
            notes: newStep.notes || ''
        };
        const updated = [...localSteps, step];
        setLocalSteps(updated);
        onUpdateSteps(updated);
        setNewStep({ title: '', date: '', notes: '' });
    };

    const handleDelete = (id) => {
        const updated = localSteps.filter(s => s.id !== id);
        setLocalSteps(updated);
        onUpdateSteps(updated);
    };

    const toggleComplete = (id) => {
        const updated = localSteps.map(s =>
            s.id === id ? { ...s, status: s.status === 'completed' ? 'scheduled' : 'completed' } : s
        );
        setLocalSteps(updated);
        onUpdateSteps(updated);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewStep(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="bg-white rounded-lg">
            {/* Existing steps */}
            <ul className="space-y-3 mb-6">
                {localSteps.length === 0 && (
                    <li className="text-slate-400 text-sm text-center py-4 italic">
                        No steps added yet. Add a step below to start tracking.
                    </li>
                )}
                {localSteps.map(step => (
                    <li key={step.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-200 transition-colors">
                        <div className="flex items-center space-x-3">
                            {step.status === 'completed' ? (
                                <CheckCircle className="w-5 h-5 text-emerald-500" />
                            ) : (
                                <Clock className="w-5 h-5 text-amber-500" />
                            )}
                            <div>
                                <p className={`font-medium ${step.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                                    {step.title}
                                </p>
                                <p className="text-xs text-slate-500">{step.date}</p>
                                {step.notes && <p className="text-xs text-slate-500 mt-1 italic">{step.notes}</p>}
                            </div>
                        </div>
                        <div className="flex items-center space-x-1">
                            <button
                                onClick={() => toggleComplete(step.id)}
                                className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                                title={step.status === 'completed' ? 'Mark as scheduled' : 'Mark as completed'}
                            >
                                {step.status === 'completed' ? <Clock className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                            </button>
                            <button
                                onClick={() => handleDelete(step.id)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                title="Delete step"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Add new step */}
            <div className="flex flex-col space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-sm font-medium text-slate-700">Add New Step</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                        type="text"
                        name="title"
                        placeholder="Step title (e.g., Phone Screen)"
                        value={newStep.title}
                        onChange={handleChange}
                        className="input-field-light w-full text-sm"
                    />
                    <input
                        type="date"
                        name="date"
                        value={newStep.date}
                        onChange={handleChange}
                        className="input-field-light w-full text-sm"
                    />
                </div>
                <textarea
                    name="notes"
                    placeholder="Optional notes"
                    value={newStep.notes}
                    onChange={handleChange}
                    rows={2}
                    className="input-field-light w-full resize-none text-sm"
                />
                <button
                    onClick={handleAddStep}
                    className="btn-primary flex items-center justify-center mt-2 py-2 text-sm"
                    disabled={!newStep.title}
                >
                    <Plus className="w-4 h-4 mr-1" /> Add Step
                </button>
            </div>
        </div>
    );
};

export default ApplicationSteps;
