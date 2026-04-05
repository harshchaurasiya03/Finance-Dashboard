import { useFinance } from "../context/AppContext";
import { useSidebar } from "../context/SidebarContext";

const AppHeader = () => {
  const { role, setRole } = useFinance();
  const { toggleSidebar, toggleMobileSidebar } = useSidebar();

  const handleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between w-full px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
      {/* LEFT: Sidebar Toggle */}
      <button
        className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
        onClick={handleToggle}
        aria-label="Toggle sidebar"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* CENTER: Title */}
      <h1 className="text-gray-800 font-semibold text-base hidden sm:block">
        Finance Dashboard
      </h1>

      {/* RIGHT: Role Switcher */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500 hidden sm:block">Role:</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </header>
  );
};

export default AppHeader;