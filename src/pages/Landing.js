const { Link } = ReactRouterDOM;

function LandingPage() {
    React.useEffect(() => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, []);

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Navbar */}
            <nav className="border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
                    <div className="text-2xl font-bold text-indigo-600">Placement Prep</div>
                    <div>
                        <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 font-medium px-4">Sign In</Link>
                        <Link to="/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                        Ace Your Placement
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                        Practice, assess, and prepare for your dream job with our comprehensive readiness platform.
                    </p>
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:text-xl md:px-10 shadow-lg hover:shadow-xl transition-all"
                    >
                        Get Started
                        <i data-lucide="arrow-right" className="ml-2 w-5 h-5"></i>
                    </Link>
                </div>

                {/* Features Grid */}
                <div className="bg-gray-50 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Card 1 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                                    <i data-lucide="code-2" className="w-6 h-6"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Practice Problems</h3>
                                <p className="text-gray-600">Solve curated coding challenges to sharpen your algorithmic skills.</p>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                                    <i data-lucide="video" className="w-6 h-6"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Mock Interviews</h3>
                                <p className="text-gray-600">Simulate real verify scenarios with AI-driven mock interviews.</p>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                                    <i data-lucide="bar-chart-2" className="w-6 h-6"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Track Progress</h3>
                                <p className="text-gray-600">Monitor your growth with detailed analytics and performance insights.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <p className="text-gray-500 text-sm">© 2026 Placement Prep Platform. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Twitter</span>
                            <i data-lucide="twitter" className="w-5 h-5"></i>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">GitHub</span>
                            <i data-lucide="github" className="w-5 h-5"></i>
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

window.LandingPage = LandingPage;
