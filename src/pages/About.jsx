export default function About() {
    return (
        <div className="py-12 px-4 max-w-7xl mx-auto dark:text-white">
            <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-8">Meet the Creators</h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                Udaan Access was developed to ensure that every participant at Udaan 2026 can navigate the event independently and comfortably.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Bhaskar Thakur</h2>
                    <p className="text-secondary font-medium mt-2">Co-Creator & Developer</p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Srishti Arun</h2>
                    <p className="text-secondary font-medium mt-2">Co-Creator & Accessibility Research Lead</p>
                </div>
            </div>

            <div className="mt-12 bg-indigo-50 dark:bg-indigo-900/30 p-8 rounded-xl border border-indigo-100 dark:border-indigo-800">
                <h2 className="text-2xl font-bold text-primary dark:text-indigo-300 mb-4">Our Mission</h2>
                <p className="text-lg text-gray-800 dark:text-gray-200">
                    To make large events inclusive, accessible, and barrier-free for everyone.
                </p>
            </div>
        </div>
    );
}
