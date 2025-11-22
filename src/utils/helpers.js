// Utility helper functions

// Format date in a user-friendly way
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return date.toLocaleDateString();
};

// Get status badge color classes
export const getStatusColors = (status) => {
    const statusMap = {
        saved: {
            bg: 'bg-slate-500/20',
            text: 'text-slate-400',
            label: 'Saved'
        },
        offer: {
            bg: 'bg-emerald-500/20',
            text: 'text-emerald-400',
            label: 'Offer'
        },
        interviewing: {
            bg: 'bg-purple-500/20',
            text: 'text-purple-400',
            label: 'Interviewing'
        },
        rejected: {
            bg: 'bg-red-500/20',
            text: 'text-red-400',
            label: 'Rejected'
        },
        applied: {
            bg: 'bg-blue-500/20',
            text: 'text-blue-400',
            label: 'Applied'
        }
    };

    return statusMap[status] || statusMap.applied;
};

// Generate unique IDs
export const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Get initials from company name for logo placeholder
export const getInitials = (name) => {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
};

// Calculate days since date
export const getDaysSince = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};
