import { Link } from 'react-router-dom';
import { useAccessibility } from '../context/AccessibilityContext';
import { FaMoon, FaSun, FaMicrophoneAlt, FaHandsHelping } from 'react-icons/fa';

export default function Navbar() {
    const { darkMode, toggleDarkMode, speakHandler } = useAccessibility();

    const handleGuideMe = () => {
        speakHandler("Voice guidance activated. How can I help you navigate Udaan 2026?");
    };

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center group">
                            <span className="text-2xl font-bold text-primary dark:text-indigo-400 group-hover:text-indigo-600 transition-colors" aria-label="Udaan Access Home">
                                Udaan <span className="text-secondary">Access</span>
                            </span>
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/features" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors">Features</Link>
                        <Link to="/map" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors">Event Map</Link>
                        <Link to="/plan" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors">Assistance</Link>
                        <Link to="/captions" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors">Live Captions</Link>
                        <Link to="/quiet-zones" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-indigo-400 font-medium transition-colors">Quiet Zones</Link>
                        <div className="flex items-center space-x-4 border-l pl-4 border-gray-300 dark:border-gray-600">
                            <button onClick={toggleDarkMode} aria-label="Toggle Dark Mode" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
                            </button>
                            <button aria-label="Voice Guide" onClick={handleGuideMe} className="flex items-center space-x-2 bg-secondary hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition-all">
                                <FaMicrophoneAlt />
                                <span>Guide Me</span>
                            </button>
                            <Link to="/help" aria-label="Request Help" className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-red-600 transition-all">
                                <FaHandsHelping />
                                <span>Help</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
