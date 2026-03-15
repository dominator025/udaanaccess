import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';

export default function HelpRequest() {
    const [status, setStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');
        setTimeout(() => {
            setStatus('success');
        }, 1500);
    };

    if (status === 'success') {
        return (
            <div className="py-20 px-4 max-w-xl mx-auto text-center dark:text-white flex flex-col items-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-green-500 mb-6">
                    <FaCheckCircle size={80} />
                </motion.div>
                <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Help is on the way!</h1>
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">A volunteer has been notified and is heading to your location.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="bg-primary hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-colors focus:ring-4 focus:ring-indigo-300"
                >
                    Make Another Request
                </button>
            </div>
        );
    }

    return (
        <div className="py-12 px-4 max-w-2xl mx-auto dark:text-white">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-4">Request Assistance</h1>
                <p className="text-lg text-gray-700 dark:text-gray-300">Need help right now? Fill out this form and we'll dispatch a volunteer immediately.</p>
            </div>

            <motion.form
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700"
            >
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="Enter your name" />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Current Location</label>
                        <select required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none">
                            <option value="">Select a venue/location...</option>
                            <option value="Main Auditorium">Main Auditorium</option>
                            <option value="Help Desk A">Help Desk A</option>
                            <option value="Library Hall">Library Hall</option>
                            <option value="Main Gate">Main Gate</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Type of Assistance</label>
                        <select required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none">
                            <option value="">Select assistance needed...</option>
                            <option value="Wheelchair assistance">Wheelchair assistance</option>
                            <option value="Volunteer escort">Volunteer escort</option>
                            <option value="Sign language interpreter">Sign language interpreter</option>
                            <option value="Medical help">Medical help</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Urgency Level</label>
                        <div className="flex gap-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" name="urgency" value="Normal" className="w-5 h-5 text-primary focus:ring-primary" defaultChecked />
                                <span>Normal</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" name="urgency" value="High" className="w-5 h-5 text-red-500 focus:ring-red-500" />
                                <span className="text-red-600 dark:text-red-400 font-semibold">High / Emergency</span>
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-indigo-700 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all focus:ring-4 focus:ring-indigo-300 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                    >
                        {status === 'submitting' ? (
                            <span>Sending Request...</span>
                        ) : (
                            <>
                                <span>Submit Request</span>
                                <FaPaperPlane />
                            </>
                        )}
                    </button>
                </div>
            </motion.form>
        </div>
    );
}
