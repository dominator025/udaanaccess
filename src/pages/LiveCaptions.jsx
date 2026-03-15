import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const MOCK_CAPTIONS = [
    "Welcome everyone to Udaan 2026.",
    "We are thrilled to see so many of you here today.",
    "Our goal is to make this event completely barrier-free.",
    "Please use the Udaan Access app to navigate the venue.",
    "If you need any assistance, our volunteers are ready to help.",
    "Let's begin the opening ceremony."
];

export default function LiveCaptions() {
    const [captions, setCaptions] = useState([]);
    const [isListening, setIsListening] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        let interval;
        if (isListening) {
            let index = 0;
            interval = setInterval(() => {
                if (index < MOCK_CAPTIONS.length) {
                    setCaptions(prev => [...prev, MOCK_CAPTIONS[index]]);
                    index++;
                } else {
                    setIsListening(false);
                }
            }, 3000);
        }
        return () => clearInterval(interval);
    }, [isListening]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [captions]);

    return (
        <div className="py-12 px-4 max-w-4xl mx-auto dark:text-white flex flex-col h-[80vh]">
            <div className="text-center mb-6">
                <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-2">Live Captions</h1>
                <p className="text-lg text-gray-700 dark:text-gray-300">Real-time transcripts for speeches and sessions.</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-t-xl p-4 shadow-sm border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <div>
                    <span className="font-semibold text-gray-900 dark:text-white">Speaker: </span>
                    <span className="text-secondary">Opening Ceremony</span>
                </div>
                <button
                    onClick={() => { setCaptions([]); setIsListening(!isListening); }}
                    className={`px-4 py-2 rounded-lg font-bold text-white transition-colors focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 ${isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-indigo-700'}`}
                >
                    {isListening ? 'Stop Listening' : 'Connect to Feed'}
                </button>
            </div>

            <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-6 rounded-b-xl shadow-inner overflow-y-auto mb-4 border border-gray-200 dark:border-gray-700">
                <div className="space-y-4">
                    {captions.length === 0 && !isListening && (
                        <p className="text-center text-gray-500 italic mt-10">Click "Connect to Feed" to start receiving live captions.</p>
                    )}
                    {captions.map((text, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={i}
                            className="text-2xl md:text-3xl font-medium tracking-wide text-gray-800 dark:text-gray-200"
                        >
                            • {text}
                        </motion.div>
                    ))}
                    <div ref={bottomRef} />
                </div>
            </div>
        </div>
    );
}
