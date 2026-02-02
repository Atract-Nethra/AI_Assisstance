export default function AppLayout({ title, children }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6">
        <h1 className="text-xl font-bold mb-8">🤖 AI Recruit</h1>

        <nav className="space-y-4 text-gray-300">
          <p className="hover:text-white cursor-pointer">Dashboard</p>
          <p className="hover:text-white cursor-pointer">Calendar</p>
          <p className="hover:text-white cursor-pointer">Profile</p>
          <p className="hover:text-red-400 cursor-pointer">Logout</p>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 flex items-center justify-between px-8 bg-white/5 border-b border-white/10">
          <h2 className="text-lg font-semibold">{title}</h2>
          <span className="text-sm text-gray-300">Welcome 👋</span>
        </header>

        {/* Page Content */}
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
