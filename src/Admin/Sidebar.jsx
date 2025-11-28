import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdAccountTree,      // Branch icon
} from "react-icons/md";
import { FaUserGraduate, FaSignOutAlt } from "react-icons/fa";
import logo from "../Assets/dbskills-logo.webp";

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeButton, setActiveButton] = useState(
    localStorage.getItem("activeButton") || "Dashboard"
  );

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dash",
      icon: <MdOutlineDashboard />,
    },
    {
      name: "Branches",
      href: "/branches",
      icon: <MdAccountTree />,
    },
    {
      name: "Candidates",
      href: "/candidates",
      icon: <FaUserGraduate />,
    },
  ];

  useEffect(() => {
    const handleResize = () => setIsSidebarOpen(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setIsSidebarOpen]);

  const handleLogout = () => navigate("/login");

  useEffect(() => {
    const currentPath = location.pathname;
    const currentItem = menuItems.find((item) => item.href === currentPath);
    if (currentItem) {
      setActiveButton(currentItem.name);
      localStorage.setItem("activeButton", currentItem.name);
    }
  }, [location.pathname]);

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 z-50 h-screen overflow-y-auto bg-white shadow-2xl w-64
        transition-transform duration-300 
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-6 flex justify-center border-b">
          <Link to="/" className="flex justify-center">
            <img src={logo} alt="Logo" className="w-28 h-auto" />
          </Link>
        </div>

        {/* Menu Items */}
        <ul className="px-5 mt-6 space-y-2">
          {menuItems.map((item) => {
            const isActive = activeButton === item.name;
            return (
              <li key={item.name}>
                <button
                  className={`flex items-center p-3 w-full rounded-lg justify-start space-x-3 font-medium transition-all
                  ${
                    isActive
                      ? "bg-[#2BB5CE] text-white shadow-md"
                      : "text-gray-700 hover:bg-[#2BB5CE]/10 hover:text-[#2BB5CE]"
                  }`}
                  onClick={() => {
                    setActiveButton(item.name);
                    localStorage.setItem("activeButton", item.name);
                    setIsSidebarOpen(false);
                    navigate(item.href);
                  }}
                >
                  
                  <span className="text-2xl">{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
          

          {/* Logout */}
          <li className="mt-8">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full p-3 rounded-lg text-gray-700 hover:bg-red-500 hover:text-white transition-colors"
            >
              <FaSignOutAlt className="text-xl" />
              <span className="font-medium">Logout</span>
            </button>

          </li>
        </ul>
      </div>

      {/* Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-10 bg-black bg-opacity-40 lg:hidden"
        >

        </div>
      )}
    </>
  );
};

export default Sidebar;
