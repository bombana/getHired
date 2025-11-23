import { useEffect } from 'react';
import { useHeaderDispatch } from '../context/HeaderContext';

const usePageHeader = (title, actions = null) => {
    const setHeader = useHeaderDispatch();

    useEffect(() => {
        setHeader({ title, actions });

        // Cleanup on unmount or when dependencies change
        return () => {
            setHeader({ title: '', actions: null });
        };
    }, [title, actions, setHeader]);
};

export default usePageHeader;
