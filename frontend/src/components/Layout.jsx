import React, { useState, useEffect } from 'react';

const Layout = ({ children }) => {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.remove('light-mode');
        } else {
            root.classList.add('light-mode');
        }
    }, [isDark]);

    return (
        <div className="app-layout">
            <header style={{
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'flex-end',
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100%',
                boxSizing: 'border-box',
                zIndex: 10
            }}>
                <label className="theme-toggle" title="Cambiar tema">
                    <input
                        type="checkbox"
                        checked={!isDark}
                        onChange={() => setIsDark(!isDark)}
                    />
                    <span className="slider round"></span>
                    <span className="toggle-label">{isDark ? 'Dark' : 'Light'}</span>
                </label>
            </header>
            <main style={{ minHeight: '100vh' }}>
                {children}
            </main>
        </div>
    );
};

export default Layout;
