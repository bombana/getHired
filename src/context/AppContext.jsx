import { createContext, useContext, useState, useEffect } from 'react';
import { mockJobs, mockTrackerEntries } from '../data/mockData';
import { useToast } from './ToastContext';

// Create context for global state
export const AppContext = createContext();

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    // State for jobs and tracker entries with localStorage persistence
    const [jobs, setJobs] = useState(() => {
        const savedJobs = localStorage.getItem('gh_jobs_v5');
        return savedJobs ? JSON.parse(savedJobs) : mockJobs;
    });

    const [trackerEntries, setTrackerEntries] = useState(() => {
        const savedEntries = localStorage.getItem('gh_tracker_v5');
        return savedEntries ? JSON.parse(savedEntries) : [];
    });

    const [selectedJob, setSelectedJob] = useState(null);
    const { addToast } = useToast();

    // Add a new job to the board
    const addJob = (newJob) => {
        const jobWithId = {
            ...newJob,
            id: Math.max(...jobs.map(j => j.id), 0) + 1,
            datePosted: new Date().toISOString().split('T')[0]
        };
        setJobs([jobWithId, ...jobs]);
        return jobWithId;
    };

    // Save job to tracker
    const saveToTracker = (job) => {
        // Check if already in tracker
        const existingEntry = trackerEntries.find(
            entry => entry.jobId === job.id ||
                (entry.company === job.company && entry.position === job.role)
        );

        if (existingEntry) {
            addToast('This job is already in your tracker!', 'info');
            return false;
        }

        const today = new Date().toISOString().split('T')[0];
        const newEntry = {
            id: `track-${Date.now()}`,
            jobId: job.id,
            company: job.company,
            companyLogo: job.companyLogo,
            position: job.role,
            status: 'saved',
            dateApplied: '',
            salary: job.salaryRange || '',
            location: job.location || '',
            applicationLink: job.applicationLink || '',
            notes: '',
            applicationSteps: [
                {
                    id: `step-${Date.now()}`,
                    title: 'Application Submitted',
                    date: today,
                    status: 'completed',
                    notes: ''
                }
            ]
        };

        setTrackerEntries([newEntry, ...trackerEntries]);
        addToast('Job saved to tracker!', 'success');
        return true;
    };

    // Add new tracker entry manually
    const addTrackerEntry = (entryData) => {
        const today = new Date().toISOString().split('T')[0];
        const newEntry = {
            id: `track-${Date.now()}`,
            ...entryData,
            applicationSteps: entryData.applicationSteps || [
                {
                    id: `step-${Date.now()}`,
                    title: 'Application Submitted',
                    date: entryData.dateApplied || today,
                    status: 'completed',
                    notes: ''
                }
            ]
        };

        setTrackerEntries([newEntry, ...trackerEntries]);
        addToast('Application added to tracker!', 'success');
        return newEntry;
    };

    // Update tracker entry
    const updateTrackerEntry = (entryId, updates) => {
        setTrackerEntries(trackerEntries.map(entry =>
            entry.id === entryId ? { ...entry, ...updates } : entry
        ));
    };

    // Delete tracker entry
    const deleteTrackerEntry = (entryId) => {
        setTrackerEntries(trackerEntries.filter(entry => entry.id !== entryId));
    };

    // Check if job is in tracker
    const isInTracker = (jobId) => {
        return trackerEntries.some(entry => entry.jobId === jobId);
    };

    // Persist jobs to localStorage
    useEffect(() => {
        localStorage.setItem('gh_jobs_v5', JSON.stringify(jobs));
    }, [jobs]);

    // Persist tracker entries to localStorage
    useEffect(() => {
        localStorage.setItem('gh_tracker_v5', JSON.stringify(trackerEntries));
    }, [trackerEntries]);

    const contextValue = {
        jobs,
        trackerEntries,
        selectedJob,
        setSelectedJob,
        addJob,
        saveToTracker,
        addTrackerEntry,
        updateTrackerEntry,
        deleteTrackerEntry,
        isInTracker
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};
