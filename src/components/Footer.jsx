import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-bold text-primary dark:text-indigo-400">Udaan Access</h3>
                        <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm">
                            Your accessibility guide for Udaan 2026. Helping every participant experience Udaan without barriers.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">Quick Links</h3>
                        <ul className="mt-4 space-y-4">
                            <li><Link to="/about" className="text-base text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/map" className="text-base text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Event Map</Link></li>
                            <li><Link to="/plan" className="text-base text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Accessibility Planner</Link></li>
                            <li><Link to="/features" className="text-base text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Features</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase">Support</h3>
                        <ul className="mt-4 space-y-4">
                            <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Contact Support</a></li>
                            <li><a href="#" className="text-base text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Accessibility Statement</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col items-center">
                    <p className="text-base text-gray-400 xl:text-center">
                        &copy; 2026 Udaan Access. Created by Bhaskar Thakur & Srishti Arun.
                    </p>
                </div>
            </div>
        </footer>
    );
}
