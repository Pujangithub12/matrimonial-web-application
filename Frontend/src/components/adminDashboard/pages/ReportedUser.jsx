import React, { useEffect, useState } from "react";

const ReportedUser = () => {
  const [reports, setReports] = useState([]);

  // Fetch reports from an API (mock data for now)
  useEffect(() => {
    const fetchReports = async () => {
      const mockReports = [
        {
          id: 1,
          reportedBy: "U001",
          reportedTo: "U002",
          content: "Inappropriate behavior",
          reportAt: "2023-10-01",
        },
        {
          id: 2,
          reportedBy: "U003",
          reportedTo: "U004",
          content: "Spamming messages",
          reportAt: "2023-10-02",
        },
        {
          id: 3,
          reportedBy: "U005",
          reportedTo: "U006",
          content: "Harassment",
          reportAt: "2023-10-03",
        },
      ];
      setReports(mockReports);
    };

    fetchReports();
  }, []);

  // Handle delete action
  const handleDelete = (reportId) => {
    const updatedReports = reports.filter((report) => report.id !== reportId);
    setReports(updatedReports);
    alert(`Report with ID ${reportId} deleted successfully!`);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg mt-10">
      <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">
        Reported Users Dashboard
      </h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
            <tr>
              <th className="px-4 py-3 text-left">S.N</th>
              <th className="px-4 py-3 text-left">Reported By</th>
              <th className="px-4 py-3 text-left">Reported To</th>
              <th className="px-4 py-3 text-left">Report Content</th>
              <th className="px-4 py-3 text-left">Report At</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reports.map((report, index) => (
              <tr
                key={report.id}
                className="hover:bg-gray-100 transition duration-200"
              >
                <td className="px-4 py-3 text-gray-700 text-center">
                  {index + 1}
                </td>
                <td className="px-4 py-3 text-gray-700">{report.reportedBy}</td>
                <td className="px-4 py-3 text-gray-700">{report.reportedTo}</td>
                <td className="px-4 py-3 text-gray-700">{report.content}</td>
                <td className="px-4 py-3 text-gray-700">{report.reportAt}</td>
                <td className="px-4 py-3 text-gray-700 text-center">
                  <button
                    onClick={() => handleDelete(report.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportedUser;
