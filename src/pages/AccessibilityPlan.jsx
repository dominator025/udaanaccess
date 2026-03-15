import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAccessibility } from '../context/AccessibilityContext';
import { FaCheck, FaExclamationCircle } from 'react-icons/fa';

export default function AccessibilityPlan() {
    const { profile, updateProfile } = useAccessibility();
    const [saved, setSaved] = useState(false);

    const profileOptions = [
        { id: 'visuallyImpaired', label: 'Visually Impaired', desc: 'High contrast, larger text, screen reader optimization' },
        { id: 'hearingImpaired', label: 'Hearing Impaired', desc: 'Live captions prioritization, visual alerts' },
        { id: 'wheelchairUser', label: 'Wheelchair User', desc: 'Accessible routes, ramps, and elevator maps' },
        { id: 'neurodivergent', label: 'Neurodivergent', desc: 'Quiet zones mapping, simplified UI' },
        { id: 'temporaryInjury', label: 'Temporary Injury', desc: 'Assistance request readiness, reduced walking paths' },
    ];

    const handleToggle = (id) => {
        updateProfile(id, !profile[id]);
        setSaved(false);
    };

    const saveProfile = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="py-12 px-4 max-w-4xl mx-auto dark:text-white flex flex-col items-center">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-4">Personalized Accessibility Planner</h1>
                <p className="text-lg text-gray-700 dark:text-gray-300">Select your preferences to customize your navigation and experience at Udaan 2026.</p>
            </div>

            <div className="w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
                <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Your Accessibility Needs</h2>

                <div className="space-y-4">
                    {profileOptions.map(option => (
                        <div
                            key={option.id}
                            onClick={() => handleToggle(option.id)}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${profile[option.id] ? 'border-primary bg-indigo-50 dark:bg-indigo-900/40' : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500'}`}
                        >
                            <div>
                                <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">{option.label}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{option.desc}</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${profile[option.id] ? 'bg-primary text-white' : 'border-2 border-gray-300 dark:border-gray-600 text-transparent'}`}>
                                <FaCheck size={12} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <button
                        onClick={saveProfile}
                        className="w-full sm:w-auto bg-primary hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 shadow-md"
                    >
                        Save Preferences
                    </button>

                    {saved && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center text-green-600 dark:text-green-400 font-medium space-x-2">
                            <FaCheck />
                            <span>Preferences saved successfully!</span>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Suggestions Section */}
            <div className="w-full mt-8 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-2xl border border-amber-200 dark:border-amber-700/50">
                <div className="flex items-center space-x-2 mb-4">
                    <FaExclamationCircle className="text-accent" size={24} />
                    <h2 className="text-xl font-bold text-amber-800 dark:text-amber-500">Smart Suggestions</h2>
                </div>
                <ul className="space-y-2 text-amber-900 dark:text-amber-300 font-medium">
                    {profile.wheelchairUser && <li>✔️ Recommended path to auditorium: View accessible routes on Map.</li>}
                    {profile.neurodivergent && <li>✔️ Find our Quiet Zones on the second floor during peak hours.</li>}
                    {profile.hearingImpaired && <li>✔️ Remember to enable Live Captions during main stage events.</li>}
                    {profile.visuallyImpaired && <li>✔️ You can use the "Guide Me" voice navigation from the top menu at any time.</li>}
                    {!Object.values(profile).some(Boolean) && <li>Select preferences above to see personalized recommendations.</li>}
                </ul>
            </div>
        </div>
    );
}
