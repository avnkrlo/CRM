export default function MainLayout({ children }) {
    return (
        <div className="font-family flex h-screen bg-gray-100 border-1">
            
            {/* Sidebar */}
            <aside className="w-1/5 bg-blue-400 text-white border-1">
                <div>
                    CRM
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col border-1">

                {/* Topbar */}
                <header className="h-1/12 w-full bg-gray-600 flex items-center border-1">
                    Topbar
                </header>

                {/* Page content */}
                <main className="flex-1 p-6 bg-gradient-to-r from-red-400 to to-slate-500 border-1">
                    {children}
                </main>

            </div>
        </div>
    );
}