import React from 'react'
import { FaEdit } from 'react-icons/fa'

const Personal = () => {
  return (
    <div>
        <table className="w-[34em]">
        <tbody>
            <tr className="border-2 border-b">
                          <td className="border-[2px] border-slate-500">
                            <div className="flex items-center justify-between px-8 py-2">
                              <div>
                                <h4 className="font-medium">Name</h4>
                                <p className="text-[15px] text-slate-500 -mt-1">
                                  Sampanna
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
                                <h4 className="font-medium">Email</h4>
                                <p className="text-[15px] text-slate-500 -mt-1">
                                  hello@gmail.com
                                </p>
                              </div>
                              <FaEdit color="#F24822" size={20} />
                            </div>
                          </td>
                        </tr>
        </tbody>
        </table>
    </div>
  )
}

export default Personal