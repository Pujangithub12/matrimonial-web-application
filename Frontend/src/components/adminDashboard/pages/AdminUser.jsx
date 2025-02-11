import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminUser = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:3000/users");
        console.log("Backend Response:", response.data);

        // Handle different response formats
        if (Array.isArray(response.data)) {
          // Case 1: Response is an array directly
          setUsers(response.data);
        } else if (response.data && Array.isArray(response.data.data)) {
          // Case 2: Response is an object with a `data` property
          setUsers(response.data.data);
        } else if (response.data && Array.isArray(response.data.users)) {
          // Case 3: Response is an object with a `users` property
          setUsers(response.data.users);
        } else {
          console.error("Unexpected response format:", response.data);
          setUsers([]); // Fallback to an empty array
        }
      } catch (error) {
        console.error("Error fetching users:", error);
        setUsers([]); // Fallback to an empty array
      }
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
              <th className="px-4 py-3 text-left">FullName</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Created At</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {Array.isArray(users) &&
              users.map((user, index) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-100 transition duration-200"
                >
                  <td className="px-4 py-3 text-gray-700 text-center">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{user.id}</td>
                  <td className="px-4 py-3 text-gray-700">{user.fullname}</td>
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
