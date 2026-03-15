import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaAssistiveListeningSystems, FaHandsHelping, FaWheelchair, FaBrain } from 'react-icons/fa';

const FEATURES = [
    { id: 1, title: 'Interactive Event Map', desc: 'Find accessible routes, ramps, and facilities with our interactive venue map.', icon: <FaMapMarkedAlt />, link: '/map' },
    { id: 2, title: 'Live Captions', desc: 'Real-time speech-to-text transcriptions for all main stage events.', icon: <FaAssistiveListeningSystems />, link: '/captions' },
    { id: 3, title: 'Assistance Request', desc: 'Instantly notify a volunteer if you need help navigating or require medical attention.', icon: <FaHandsHelping />, link: '/help' },
    { id: 4, title: 'Personalized Plan', desc: 'Set your accessibility preferences to receive customized guidance and notifications.', icon: <FaWheelchair />, link: '/plan' },
    { id: 5, title: 'Quiet Zones', desc: 'Locate sensory-friendly safe spaces with low noise and dim lighting across the venue.', icon: <FaBrain />, link: '/quiet-zones' },
];

export default function Features() {
    return (
        <div className="py-12 px-4 max-w-7xl mx-auto dark:text-white">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-4">Udaan Access Features</h1>
                <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                    Explore the tools we've built to make Udaan 2026 the most inclusive student summit in India.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {FEATURES.map((feature, index) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        key={feature.id}
                        className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300"
                    >
                        <div className="text-5xl text-secondary dark:text-emerald-400 mb-6">
                            {feature.icon}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-8 flex-grow">{feature.desc}</p>
                        <Link
                            to={feature.link}
                            className="mt-auto w-full bg-indigo-50 dark:bg-gray-700 text-primary dark:text-indigo-300 font-bold py-3 rounded-xl hover:bg-primary hover:text-white dark:hover:bg-indigo-600 transition-colors focus:ring-4 focus:ring-indigo-300"
                        >
                            Explore Tool
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
