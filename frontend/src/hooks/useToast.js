import { useState, useCallback } from 'react';

export const useToast = () => {
    const [toast, setToast] = useState(null);

    const showToast = useCallback((message, type = 'info', duration = 4000) => {
        setToast({ message, type });

        setTimeout(() => {
            setToast(null);
        }, duration);
    }, []);

    const hideToast = useCallback(() => {
        setToast(null);
    }, []);

    return { toast, showToast, hideToast };
};
