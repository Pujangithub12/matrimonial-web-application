import React from "react";
import { FaEdit } from "react-icons/fa";

const Matchmaking = ({profileData}) => {
  return (
    <div>
      <div>
        <table className="w-[34em]">
          <tbody>
            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Diet Peference</h4>
                    <p className="text-[15px] text-slate-500 -mt-1">{profileData?.DemographicDetails?.[0]?.dietPreference}</p>
                  </div>
                  <FaEdit color="#F24822" size={20} />
                </div>
              </td>
            </tr>

            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Height</h4>
                    <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.DemographicDetails?.[0]?.height}
                    </p>
                  </div>
                  <FaEdit color="#F24822" size={20} />
                </div>
              </td>
            </tr>
            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Family Type</h4>
                    <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.FamilyDetails?.[0]?.familyValues}
                    </p>
                  </div>
                  <FaEdit color="#F24822" size={20} />
                </div>
              </td>
            </tr>
            <tr className="border-2 border-b">
              <td className="border-[2px] border-slate-500">
                <div className="flex items-center justify-between px-8 py-2">
                  <div>
                    <h4 className="font-medium">Income Range</h4>
                    <p className="text-[15px] text-slate-500 -mt-1">
                      {profileData?.DemographicDetails?.[0]?.incomeRange}
                    </p>
                  </div>
                  <FaEdit color="#F24822" size={20} />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Matchmaking;
