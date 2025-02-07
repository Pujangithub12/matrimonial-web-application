import React, { useState } from "react";

function AdminDashboard() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    // Redirect to home page
    window.location.href = "/";
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-6">
          <h2 className="text-lg font-semibold">Dashboard</h2>
        </div>
        <nav className="mt-6">
          <a href="#" className="block py-2.5 px-4 hover:bg-gray-200">
            Users
          </a>
          <a href="#" className="block py-2.5 px-4 hover:bg-gray-200">
            Reported Members
          </a>
          <a href="#" className="block py-2.5 px-4 hover:bg-gray-200">
            Blocked Users
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 bg-white shadow-md">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative">
              <span className="text-gray-600">🔔</span>
              <span className="absolute top-0 right-0 inline-block w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2"
              >
                <span className="text-gray-600">👤</span>
                <span className="text-gray-800">Admin</span>
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg">
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Total Users Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold">Total Users</h3>
              <p className="text-2xl font-bold">10,234</p>
            </div>

            {/* Total Matches Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold">Total Matches</h3>
              <p className="text-2xl font-bold">1,234</p>
            </div>

            {/* Reported Profiles Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold">
                {" "}
                Total Reported Profiles
              </h3>
              <p className="text-2xl font-bold">56</p>
              <p className="text-sm text-gray-500">Pending review</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
export default AdminDashboard;
