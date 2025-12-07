import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function MainLayout() {
  return (
    <div className="flex w-full h-screen bg-gray-100">
      
      <Sidebar />

      <div className="flex flex-col flex-1">
        
        <Topbar />

        <main className="p-5 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
