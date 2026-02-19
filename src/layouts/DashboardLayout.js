const { Link, Outlet, useLocation } = ReactRouterDOM;

function DashboardLayout() {
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: 'layout-dashboard' },
        { name: 'Practice', path: '/practice', icon: 'code-2' },
        { name: 'Assessments', path: '/assessments', icon: 'file-check' },
        { name: 'Resources', path: '/resources', icon: 'book-open' },
        { name: 'Profile', path: '/profile', icon: 'user' },
    ];

    React.useEffect(() => {
        // Initialize Lucide icons after render
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [location.pathname]);

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-indigo-600">Placement Prep</h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                                        ? 'bg-indigo-50 text-indigo-700'
                                        : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                <i data-lucide={item.icon} className="w-5 h-5 mr-3"></i>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                            JD
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">John Doe</p>
                            <p className="text-xs text-gray-500">Student</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header */}
                <header className="bg-white border-b border-gray-200 p-4 md:hidden flex justify-between items-center">
                    <h1 className="text-xl font-bold text-indigo-600">Placement Prep</h1>
                    <button className="p-2 rounded-md hover:bg-gray-100">
                        <i data-lucide="menu" className="w-6 h-6"></i>
                    </button>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

window.DashboardLayout = DashboardLayout;
