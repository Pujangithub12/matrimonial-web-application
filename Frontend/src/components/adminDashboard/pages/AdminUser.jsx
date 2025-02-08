import React, { useEffect, useState } from "react";

const AdminUser = () => {
  const [users, setUsers] = useState([]);

  // Fetch users from an API (mock data for now)
  useEffect(() => {
    const fetchUsers = async () => {
      const mockUsers = [
        {
          id: 1,
          userId: "U001",
          name: "John Doe",
          email: "john@example.com",
          createdAt: "2023-10-01",
        },
        {
          id: 2,
          userId: "U002",
          name: "Jane Smith",
          email: "jane@example.com",
          createdAt: "2023-10-02",
        },
        {
          id: 3,
          userId: "U003",
          name: "Alice Johnson",
          email: "alice@example.com",
          createdAt: "2023-10-03",
        },
      ];
      setUsers(mockUsers);
    };

    fetchUsers();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg mt-10">
      <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">
        User Dashboard
      </h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
            <tr>
              <th className="px-4 py-3 text-left">S.N</th>
              <th className="px-4 py-3 text-left">User ID</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Created At</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user, index) => (
              <tr
                key={user.id}
                className="hover:bg-gray-100 transition duration-200"
              >
                <td className="px-4 py-3 text-gray-700 text-center">
                  {index + 1}
                </td>
                <td className="px-4 py-3 text-gray-700">{user.userId}</td>
                <td className="px-4 py-3 text-gray-700">{user.name}</td>
                <td className="px-4 py-3 text-gray-700">{user.email}</td>
                <td className="px-4 py-3 text-gray-700">{user.createdAt}</td>
                <td className="px-4 py-3">
                  <a
                    href={`/profile/${user.id}`}
                    className="text-blue-600 font-medium hover:text-blue-800 transition duration-200"
                  >
                    View Profile
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUser;
