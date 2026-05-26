import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiOutlineMenuUnfold, AiOutlineClose } from 'react-icons/ai';
import { MdAssignment, MdOutlineDashboard } from 'react-icons/md';
import { FaUser } from 'react-icons/fa';
import { BsFillChatFill, BsFillCameraVideoFill } from 'react-icons/bs';

const Nav = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const ToggleSidebar = () => setIsOpen(!isOpen);

  const logout = () => {
    localStorage.removeItem('token');
    window.location = "/";
  };

  const menuItems = [
    { to: "/dashboard", icon: MdOutlineDashboard, label: "Dashboard" },
    { to: "/assignment-list", icon: MdAssignment, label: "Practice" },
    { to: "/video-list", icon: BsFillCameraVideoFill, label: "Videos" },
    { to: "/user", icon: FaUser, label: "Users" },
    { to: "/chat", icon: BsFillChatFill, label: "Chat" },
  ];

  return (
    <>
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#020617]/95 backdrop-blur-2xl border-r border-[#1E293B] 
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>

        {/* Sidebar Header */}
        <div className="p-6 border-b border-[#1E293B] flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <FaUser className="text-white text-2xl" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl tracking-tight">Teacher Panel</h2>
            <p className="text-cyan-400 text-xs">Admin Portal</p>
          </div>
          <button 
            onClick={ToggleSidebar}
            className="ml-auto lg:hidden text-gray-400 hover:text-white"
          >
            <AiOutlineClose size={26} />
          </button>
        </div>

        {/* Menu */}
        <div className="p-4">
          <ul className="space-y-1">
            {menuItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <li key={i}>
                  <Link
                    to={item.to}
                    onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
                    className="group flex items-center gap-4 px-5 py-3.5 rounded-2xl text-gray-300 hover:bg-[#1E293B] hover:text-white transition-all"
                  >
                    <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#0F172A] group-hover:bg-cyan-500/10 transition-colors">
                      <Icon className="text-xl text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Sidebar Footer */}
        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={logout}
            className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 hover:text-red-300 rounded-2xl font-medium transition-all"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden" onClick={ToggleSidebar} />
      )}

      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 lg:left-72 bg-[#020617]/90 backdrop-blur-xl border-b border-[#1E293B] z-40">
        <div className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button 
              onClick={ToggleSidebar}
              className="lg:hidden p-2.5 rounded-2xl hover:bg-[#1E293B] text-cyan-400 transition-colors"
            >
              <AiOutlineMenuUnfold size={28} />
            </button>
            
            <h1 className="text-white text-2xl font-bold tracking-tight">
              {props.title || "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block px-4 py-1.5 bg-[#0F172A] border border-[#1E293B] rounded-2xl text-sm text-gray-400">
              Welcome back, Teacher
            </div>
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
              T
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;