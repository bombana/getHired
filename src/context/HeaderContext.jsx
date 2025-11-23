import { createContext, useContext, useState, useMemo } from 'react';

const HeaderStateContext = createContext();
const HeaderDispatchContext = createContext();

export const HeaderProvider = ({ children }) => {
    const [headerConfig, setHeaderConfig] = useState({
        title: '',
        subtitle: null,
        actions: null
    });

    // Memoize the state value to prevent unnecessary re-renders
    const stateValue = useMemo(() => headerConfig, [headerConfig]);

    // Memoize the dispatch function
    const setHeader = useMemo(() => (config) => {
        setHeaderConfig(prev => ({ ...prev, ...config }));
    }, []);

    return (
        <HeaderStateContext.Provider value={stateValue}>
            <HeaderDispatchContext.Provider value={setHeader}>
                {children}
            </HeaderDispatchContext.Provider>
        </HeaderStateContext.Provider>
    );
};

export const useHeaderState = () => {
    const context = useContext(HeaderStateContext);
    if (context === undefined) {
        throw new Error('useHeaderState must be used within a HeaderProvider');
    }
    return context;
};

export const useHeaderDispatch = () => {
    const context = useContext(HeaderDispatchContext);
    if (context === undefined) {
        throw new Error('useHeaderDispatch must be used within a HeaderProvider');
    }
    return context;
};

// Deprecated: for backward compatibility during refactor, but we should switch to specific hooks
export const useHeader = () => {
    return {
        headerConfig: useHeaderState(),
        setHeader: useHeaderDispatch()
    };
};
