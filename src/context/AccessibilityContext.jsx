import { createContext, useState, useEffect, useContext } from 'react';

const AccessibilityContext = createContext();

export const useAccessibility = () => useContext(AccessibilityContext);

export const AccessibilityProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false);
    const [fontSize, setFontSize] = useState('normal'); // 'normal', 'large', 'x-large'
    const [profile, setProfile] = useState({
        visuallyImpaired: false,
        hearingImpaired: false,
        wheelchairUser: false,
        neurodivergent: false,
        temporaryInjury: false,
    });

    // Toggle Dark Mode
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // Adjust Font Size
    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove('text-base', 'text-lg', 'text-xl');
        if (fontSize === 'large') {
            html.classList.add('text-lg');
        } else if (fontSize === 'x-large') {
            html.classList.add('text-xl');
        } else {
            html.classList.add('text-base');
        }
    }, [fontSize]);

    const toggleDarkMode = () => setDarkMode(prev => !prev);

    const speakHandler = (text) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    const updateProfile = (key, value) => {
        setProfile(prev => ({ ...prev, [key]: value }));
    };

    return (
        <AccessibilityContext.Provider value={{
            darkMode, toggleDarkMode,
            fontSize, setFontSize,
            profile, updateProfile,
            speakHandler
        }}>
            {children}
        </AccessibilityContext.Provider>
    );
};
