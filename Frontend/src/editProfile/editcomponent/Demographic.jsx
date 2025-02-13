import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import axios from "axios"; // Import axios for API calls

const Demographic = ({ profileData }) => {
  // State to hold form data
  const [demographicData, setDemographicData] = useState({
    maritalStatus: profileData?.DemographicDetails?.[0]?.maritalStatus || "",
    religion: profileData?.FamilyDetails?.[0]?.religion || "",
    employmentStatus:profileData?.DemographicDetails?.[0]?.employmentStatus || "",
    educationLevel: profileData?.DemographicDetails?.[0]?.educationLevel || "",
  });

  // State to track which field is being edited
  const [editField, setEditField] = useState(null);

  // Handle input change
  const handleChange = (field, value) => {
    setDemographicData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle Save to update data in the database
  const handleSave = async () => {
    try {
      // Replace with your actual API endpoint
      await axios.put(
        "http://localhost:3000/demographic-details",
        {
          id: profileData?.DemographicDetails?.[0]?.id, // Pass the ID of the demographic details
          ...demographicData,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Send JWT token
          },
        }
      );

      // Exit edit mode after saving
      setEditField(null);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  return (
    <div>
      <div>
        <table className="w-[34em]">
          <tbody>
            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Marital Status</h4>
                    {editField === "maritalStatus" ? (
                      <input
                        type="text"
                        value={demographicData.maritalStatus}
                        onChange={(e) =>
                          handleChange("maritalStatus", e.target.value)
                        }
                        className="text-[15px] text-slate-500 -mt-1 border border-gray-300 rounded px-2 py-1"
                      />
                    ) : (
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {demographicData.maritalStatus}
                      </p>
                    )}
                    {/* <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.DemographicDetails?.[0]?.maritalStatus}
                    </p> */}
                  </div>
                  <FaEdit
                    color="#F24822"
                    size={20}
                    onClick={() => setEditField("maritalStatus")}
                    className="cursor-pointer"
                  />
                </div>
              </td>
            </tr>

            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Religion</h4>
                    {editField === "religion" ? (
                      <input
                        type="text"
                        value={demographicData.religion}
                        onChange={(e) =>
                          handleChange("religion", e.target.value)
                        }
                        className="text-[15px] text-slate-500 -mt-1 border border-gray-300 rounded px-2 py-1"
                      />
                    ) : (
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {demographicData.religion}
                      </p>
                    )}
                    {/* <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.FamilyDetails?.[0]?.religion}
                    </p> */}
                  </div>
                  <FaEdit
                    color="#F24822"
                    size={20}
                    onClick={() => setEditField("religion")}
                    className="cursor-pointer"
                  />
                </div>
              </td>
            </tr>
            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Employment Status</h4>
                    {editField === "employmentStatus" ? (
                      <input
                        type="text"
                        value={demographicData.employmentStatus}
                        onChange={(e) =>
                          handleChange("employmentStatus", e.target.value)
                        }
                        className="text-[15px] text-slate-500 -mt-1 border border-gray-300 rounded px-2 py-1"
                      />
                    ) : (
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {demographicData.employmentStatus}
                      </p>
                    )}
                    {/* <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.DemographicDetails?.[0]?.employmentStatus}
                    </p> */}
                  </div>
                  <FaEdit
                    color="#F24822"
                    size={20}
                    onClick={() => setEditField("employmentStatus")}
                    className="cursor-pointer"
                  />
                </div>
              </td>
            </tr>
            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Educaion Level</h4>

                    {editField === "educationLevel" ? (
                      <input
                        type="text"
                        value={demographicData.educationLevel}
                        onChange={(e) =>
                          handleChange("educationLevel", e.target.value)
                        }
                        className="text-[15px] text-slate-500 -mt-1 border border-gray-300 rounded px-2 py-1"
                      />
                    ) : (
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {demographicData.educationLevel}
                      </p>
                    )}
                    {/* <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.DemographicDetails?.[0]?.educationLevel}
                    </p> */}
                  </div>
                  <FaEdit
                    color="#F24822"
                    size={20}
                    onClick={() => setEditField("educationLevel")}
                    className="cursor-pointer"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <button
          onClick={handleSave}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default Demographic;
