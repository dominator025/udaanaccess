import { FaBrain, FaSearch } from 'react-icons/fa';
import { motion } from 'framer-motion';

const QUIET_ZONES = [
    { id: 1, name: 'Library Hall', location: 'Block B, 1st Floor', noiseLevel: 'Low', lightLevel: 'Dim', seating: 'Couches, Bean Bags', available: 12 },
    { id: 2, name: 'Meditation Room', location: 'Wellness Center', noiseLevel: 'Very Quiet', lightLevel: 'Very Dim', seating: 'Floor Mats', available: 5 },
    { id: 3, name: 'Garden Pavilion', location: 'South Courtyard', noiseLevel: 'Low (Nature)', lightLevel: 'Natural', seating: 'Benches', available: 20 },
    { id: 4, name: 'Sensory Relief Room', location: 'Main Building, Room 102', noiseLevel: 'Quiet', lightLevel: 'Adjustable', seating: 'Recliners', available: 3 },
];

export default function QuietZones() {
    return (
        <div className="py-12 px-4 max-w-6xl mx-auto dark:text-white">
            <div className="text-center mb-12">
                <div className="flex justify-center mb-4">
                    <div className="bg-indigo-100 dark:bg-indigo-900 p-4 rounded-full text-primary dark:text-indigo-400">
                        <FaBrain size={48} />
                    </div>
                </div>
                <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-4">Quiet Zones Locator</h1>
                <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                    Sometimes large events can feel overwhelming. Find calm spaces designed for sensory relief across the Udaan 2026 venue.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Search for a quiet zone..."
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm"
                    />
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <select className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary outline-none shadow-sm">
                    <option>Sort by: Nearest</option>
                    <option>Sort by: Availability</option>
                    <option>Sort by: Quietness</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {QUIET_ZONES.map((zone, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={zone.id}
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{zone.name}</h2>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">{zone.location}</p>
                            </div>
                            <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-bold">
                                {zone.available} spots open
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                <span className="block text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Noise Level</span>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{zone.noiseLevel}</span>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                <span className="block text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Lighting</span>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{zone.lightLevel}</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-4 mt-4">
                            <span className="text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold">Seating:</span> {zone.seating}</span>
                            <button className="text-primary dark:text-indigo-400 font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-primary rounded px-2">
                                Directions
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
