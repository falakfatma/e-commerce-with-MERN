import React from "react";
import toast from "react-hot-toast";

function Sidebar() {
  return (
    <>
     {/* SideBar */}
     <div className="w-64 h-screen bg-gray-100 p-4 border-r border-gray-300">
        <h2 className="text-2xl font-bold mb-6">Sidebar</h2>
        <ul className="space-y-4">
            <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
                Dashboard
            </a>
            </li>
            <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
                Profile
            </a>
            </li>
            <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
                Settings
            </a>
            </li>
            <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
                Logout
            </a>
            </li>
        </ul>
    </div>
    </>
  );
}

export default Sidebar;
