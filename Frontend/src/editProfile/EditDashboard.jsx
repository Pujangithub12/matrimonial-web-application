import React, { useState } from "react";
import wedding from "../assets/wedding.jpeg";
import mainLogo from "../assets/main-logo.png";
import SelectComponent from "./SelectComponent";
import TableComponent from "./TableComponent";
import { data } from "./maindata.js";

const EditDashboard = () => {
  // State to track the selected category
  const [selectedCategory, setSelectedCategory] = useState("personalInfo");

  return (
    <div className="flex flex-col h-screen font-outfit" id="dashboard">
      <nav className="absolute z-10 bg-white w-full flex items-center justify-center h-[12%]">
        <img src={mainLogo} className="w-20 pl-3" alt="logo" />

        <div className="flex items-center justify-end pr-8 gap-x-12 w-[85%]"></div>
      </nav>
      <div className="relative w-full h-[100%] overflow-hidden ">
        <img className="w-full " src={wedding} alt="wedding" />
      </div>

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500 to-orange-400 opacity-70"></div>

      {/* White box */}
      <div className="absolute flex justify-around items-center bg-transparent left-44 top-[16%] w-[80%] h-[32em]  ">
        <div className=" bg-white w-[25%] rounded-3xl h-full pt-8">
          <h1 className="text-[#F24822] text-3xl font-semibold border-b-2 text-center">
            Edit Profile
          </h1>
          <div className="flex flex-col pt-6 text-center">
            <button onClick={() => setSelectedCategory("personalInfo")}>
              <SelectComponent name="Personal Info" />
            </button>
            <button onClick={() => setSelectedCategory("demographicDetails")}>
              <SelectComponent name="Demographic Details" />
            </button>
            <button onClick={() => setSelectedCategory("matchmakingDetails")}>
              <SelectComponent name="Matchmaking Details" />
            </button>
            <button onClick={() => setSelectedCategory("preferences")}>
              <SelectComponent name="Preferences" />
            </button>
            <button>
              <SelectComponent name="Photos" />
            </button>
            <button>
              <SelectComponent name="Account Setting" />
            </button>
            <div>
              <button className="border-2 border-[#F24822] px-8 py-2 rounded-lg text-[#F24822] font-extrabold mt-6">
                Back
              </button>
            </div>
          </div>
        </div>

        {/* Large white box with table */}

        <div className="relative bg-white w-[50em] rounded-3xl h-full flex justify-center items-center">
          <TableComponent data={data[selectedCategory]} />
        </div>
      </div>
    </div>
  );
};

export default EditDashboard;
