const { HashRouter, Routes, Route, Navigate } = ReactRouterDOM;

// Import Components (These are available via window due to global scope for Babel Standalone)
const LandingPage = window.LandingPage;
const DashboardLayout = window.DashboardLayout;
const PlaceholderPage = window.PlaceholderPage;

function App() {
    return (
        <HashRouter>
            <Routes>
                {/* Public Route */}
                <Route path="/" element={<LandingPage />} />

                {/* Dashboard Routes */}
                <Route path="/" element={<DashboardLayout />}>
                    <Route path="dashboard" element={
                        <PlaceholderPage
                            title="Dashboard Overview"
                            description="Track your daily progress and upcoming tasks."
                        />
                    } />
                    <Route path="practice" element={
                        <PlaceholderPage
                            title="Practice Problems"
                            description="Solve algorithmic challenges and data structure problems."
                        />
                    } />
                    <Route path="assessments" element={
                        <PlaceholderPage
                            title="Assessments"
                            description="Take mock tests and evaluate your readiness."
                        />
                    } />
                    <Route path="resources" element={
                        <PlaceholderPage
                            title="Learning Resources"
                            description="Access study materials, cheat sheets, and guides."
                        />
                    } />
                    <Route path="profile" element={
                        <PlaceholderPage
                            title="User Profile"
                            description="Manage your account settings and preferences."
                        />
                    } />
                </Route>

                {/* Catch all redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </HashRouter>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
