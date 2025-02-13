import React from 'react'
import { FaEdit } from 'react-icons/fa'

const Peference = ({profileData}) => {
  return (
    <div>
      <div>
        <div>
          <table className="w-[34em]">
            <tbody>
              <tr className="border-2 border-b">
                <td className="border-[2px] border-slate-500">
                  <div className="flex items-center justify-between px-8 py-2">
                    <div>
                      <h4 className="font-medium">Marital Status</h4>
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {profileData?.PartnerPreference?.[0]?.maritalStatus}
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
                      <h4 className="font-medium">Age Range</h4>
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {profileData?.PartnerPreference?.[0]?.ageRange}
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
                      <h4 className="font-medium">Religion</h4>
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {profileData?.PartnerPreference?.[0]?.religion}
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
                      <h4 className="font-medium">Employment Status</h4>
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {profileData?.PartnerPreference?.[0]?.employmentStatus}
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
                      <h4 className="font-medium">Diet Peference</h4>
                      <p className="text-[15px] text-slate-500 -mt-1">
                        {profileData?.PartnerPreference?.[0]?.dietPreference}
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
    </div>
  );
}

export default Peference