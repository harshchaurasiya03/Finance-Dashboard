import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";

const LayoutContent = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <AppSidebar />

      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out
          lg:ml-[72px]
          ${isExpanded || isHovered ? "lg:ml-[240px]" : "lg:ml-[72px]"}
        `}
      >
        <AppHeader />

        <main className="flex-1 p-4 md:p-6 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;