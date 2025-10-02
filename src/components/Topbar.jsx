import React from "react";

export default function Topbar() {
  return (
    <div className="h-14 bg-white shadow flex items-center px-6 justify-between">
      <h1 className="text-xl font-bold text-gray-700">OBE Dashboard</h1>
      <div className="text-sm text-gray-500">Welcome, Admin</div>
    </div>
  );
}
