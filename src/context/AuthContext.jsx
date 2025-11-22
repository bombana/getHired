import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved user in localStorage
        const savedUser = localStorage.getItem('gethired_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    const mockUser = {
                        id: 'user-' + Date.now(),
                        name: email.split('@')[0],
                        email: email,
                        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=random`,
                        phone: '',
                        bio: '',
                        location: '',
                        linkedIn: '',
                        createdAt: new Date().toISOString(),
                        isGuest: false
                    };
                    setUser(mockUser);
                    localStorage.setItem('gethired_user', JSON.stringify(mockUser));
                    resolve(mockUser);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 800); // Simulate network delay
        });
    };

    const guestLogin = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const guestUser = {
                    id: 'guest-' + Date.now(),
                    name: 'Guest User',
                    email: 'guest@example.com',
                    avatar: `https://ui-avatars.com/api/?name=Guest+User&background=random&color=fff`,
                    isGuest: true,
                    createdAt: new Date().toISOString()
                };
                setUser(guestUser);
                // We do NOT save guest user to localStorage to ensure it's ephemeral
                // OR we can save it but with a flag to clear it on next session if we wanted strict ephemeral.
                // For now, let's NOT save to localStorage so refresh clears it, enforcing "unsaved progress" warning validity.
                // BUT, if we don't save to localStorage, a refresh will log them out immediately, which might be annoying.
                // Let's save to sessionStorage instead? Or just localStorage but handle it.
                // User said "need to inform the user that an account is needed to save the progress".
                // This implies data is NOT saved. So not persisting auth state is consistent with that.
                // However, a refresh losing login state is bad UX even for guests.
                // Let's save to localStorage but maybe we can clear data on logout.
                localStorage.setItem('gethired_user', JSON.stringify(guestUser));
                resolve(guestUser);
            }, 500);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('gethired_user');
    };

    const updateUser = (updates) => {
        if (user?.isGuest) return; // Prevent updates for guest
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('gethired_user', JSON.stringify(updatedUser));
    };

    const uploadAvatar = (imageData) => {
        if (user?.isGuest) return; // Prevent avatar upload for guest
        // imageData should be a base64 string or URL
        const updatedUser = { ...user, avatar: imageData };
        setUser(updatedUser);
        localStorage.setItem('gethired_user', JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, login, guestLogin, logout, loading, updateUser, uploadAvatar }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
