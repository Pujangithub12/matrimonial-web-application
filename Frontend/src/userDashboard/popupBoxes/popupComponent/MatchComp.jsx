import React from 'react'
import profilePic from "../../../assets/Chat photo.png";
import { BiMessageRoundedDetail } from 'react-icons/bi';

const MatchComp = () => {
  return (
    <div className="flex gap-x-4 hover:bg-slate-200 py-2 pl-2 ">
      <img className="w-9" src={profilePic} alt="profilepic" />
      <div className="flex items-center gap-x-10 ">
        <h3 className="w-32">Pujan Khanal</h3>
        {/* message  */}
        <BiMessageRoundedDetail className="text-[#F24822] text-2xl" />
      </div>
    </div>
  );
}

export default MatchComp