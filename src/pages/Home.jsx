import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaMapMarkedAlt, FaHandsHelping, FaWheelchair, FaBlind, FaDeaf } from 'react-icons/fa';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-indigo-50 dark:bg-gray-800 transition-colors">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl font-extrabold text-primary dark:text-indigo-400 mb-6"
                >
                    Udaan Access
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 font-medium mb-4 max-w-2xl"
                >
                    Your accessibility guide for Udaan 2026.
                </motion.p>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-3xl"
                >
                    "Helping every participant experience Udaan without barriers."
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link to="/map" className="flex items-center justify-center space-x-2 bg-primary hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800">
                        <FaMapMarkedAlt />
                        <span>Explore Accessibility Map</span>
                    </Link>
                    <Link to="/plan" className="flex items-center justify-center space-x-2 bg-white dark:bg-gray-700 text-primary dark:text-indigo-400 border-2 border-primary dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-600 px-8 py-4 rounded-xl font-bold text-lg shadow-md transition-all focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800">
                        <FaHandsHelping />
                        <span>Get Assistance</span>
                    </Link>
                </motion.div>
            </section>

            {/* Feature Highlights */}
            <section className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">Inclusive Environment</h2>
                    <div className="flex flex-wrap justify-center gap-12 text-primary dark:text-indigo-400 text-6xl">
                        <FaWheelchair title="Wheelchair Accessible" className="hover:text-secondary transition-colors" />
                        <FaBlind title="Visually Impaired Support" className="hover:text-secondary transition-colors" />
                        <FaDeaf title="Hearing Impaired Support" className="hover:text-secondary transition-colors" />
                        <FaHandsHelping title="On-Demand Assistance" className="hover:text-secondary transition-colors" />
                    </div>
                </div>
            </section>
        </div>
    );
}
