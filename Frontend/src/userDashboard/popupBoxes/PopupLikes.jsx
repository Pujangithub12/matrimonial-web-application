import React from 'react'
import LikesComp from './popupComponent/LikesComp';

const PopupLikes = () => {
  return (
    <div className="absolute -right-4 mt-2 p-3 h-[520px] w-[25em] bg-white border border-gray-300 rounded">
      <h1 className="text-[#F24822] font-bold text-xl ml-1">Likes</h1>
      <ul className="flex flex-col font-semibold text-lg pl-2 mt-5 w-full gap-y-4">
        <li>
          <LikesComp name="Sampanna Sapkota"/>
        </li>
        <li>
          <LikesComp name="Sujan Bhattarai"/>
        </li>
        <li>
          <LikesComp name="Pujan Khanal"/>
        </li>
      </ul>
    </div>
  );
}

export default PopupLikes