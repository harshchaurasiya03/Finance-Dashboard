import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import { useFinance } from "../context/AppContext";
import { MdDashboard, MdSwapHoriz, MdInsights } from "react-icons/md";

const ROLE_BASED_ACCESS = {
  viewer: ["Dashboard", "Transactions", "Insights"],
  admin: "ALL",
};

const navItems = [
  { icon: <MdDashboard size={20} />, name: "Dashboard", path: "/" },
  {
    icon: <MdSwapHoriz size={20} />,
    name: "Transactions",
    path: "/transactions",
  },
  { icon: <MdInsights size={20} />, name: "Insights", path: "/insights" },
];

const AppSidebar = () => {
  const { role } = useFinance();
  const { isExpanded, isMobileOpen, isHovered, setIsHovered, setIsMobileOpen } =
    useSidebar();
  const location = useLocation();

  const isActive = useCallback(
    (path) => location.pathname === path,
    [location.pathname],
  );

  const filterMenusByRole = (items) => {
    if (ROLE_BASED_ACCESS[role] === "ALL") return items;
    return items.filter((item) => ROLE_BASED_ACCESS[role]?.includes(item.name));
  };

  const showLabel = isExpanded || isHovered || isMobileOpen;

  return (
    <>
      {/* Mobile overlay click close */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen bg-gray-900 border-r border-gray-700 transition-all duration-300 ease-in-out
    ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
    ${isMobileOpen ? "w-[240px]" : isExpanded || isHovered ? "w-[240px]" : "w-[72px]"}
  `}
        onMouseEnter={() => !isMobileOpen && setIsHovered(true)}
        onMouseLeave={() => !isMobileOpen && setIsHovered(false)}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-700">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center font-bold text-white text-sm flex-shrink-0">
            F
          </div>
          {showLabel && (
            <span className="text-white font-semibold text-lg tracking-wide">
              FinTrack
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-3 mt-2">
          <ul className="flex flex-col gap-1">
            {filterMenusByRole(navItems).map((nav, index) => (
              <li key={index}>
                <Link
                  to={nav.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150
    ${
      isActive(nav.path)
        ? "bg-blue-600 text-white"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }
  `}
                >
                  <span className="flex-shrink-0">{nav.icon}</span>
                  {showLabel && (
                    <span className="text-sm font-medium whitespace-nowrap">
                      {nav.name}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Role badge at bottom */}
        {showLabel && (
          <div className="absolute bottom-4 left-0 right-0 px-4">
            <div className="bg-gray-800 rounded-lg px-3 py-2 text-xs text-gray-400 text-center">
              Role:{" "}
              <span className="text-blue-400 font-semibold capitalize">
                {role}
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default AppSidebar;
