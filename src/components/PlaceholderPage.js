function PlaceholderPage({ title, description }) {
    React.useEffect(() => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [title]);

    return (
        <div>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
                <p className="mt-2 text-gray-600">{description}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 mb-4">
                    <i data-lucide="construction" className="w-8 h-8"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Under Construction</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                    This module is currently being built. Check back soon for updates on the {title} feature.
                </p>
                <div className="mt-6">
                    <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
                        Notify Me
                    </button>
                </div>
            </div>
        </div>
    );
}

window.PlaceholderPage = PlaceholderPage;
