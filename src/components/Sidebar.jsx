import React from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, ChartBarIcon, AcademicCapIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

export default function Sidebar() {
  const linkClasses = ({ isActive }) =>
    `flex flex-col items-center mb-6 cursor-pointer ${
      isActive ? "text-blue-600" : "text-gray-500"
    }`;

  return (
    <div className="w-20 bg-white shadow flex flex-col items-center py-6">
      <NavLink to="/" className={linkClasses}>
        <HomeIcon className="h-7 w-7" />
        <span className="text-xs">Home</span>
      </NavLink>
      <NavLink to="/courses" className={linkClasses}>
        <AcademicCapIcon className="h-7 w-7" />
        <span className="text-xs">Courses</span>
      </NavLink>
      <NavLink to="/reports" className={linkClasses}>
        <ChartBarIcon className="h-7 w-7" />
        <span className="text-xs">Reports</span>
      </NavLink>
      <NavLink to="/settings" className={linkClasses}>
        <Cog6ToothIcon className="h-7 w-7" />
        <span className="text-xs">Settings</span>
      </NavLink>
    </div>
  );
}
