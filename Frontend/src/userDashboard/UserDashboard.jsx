import React, { useEffect, useState } from "react";
import mainLogo from "../assets/main-logo.png";
import wedding from "../assets/wedding.jpeg";
import { RiHeartsFill } from "react-icons/ri";
import json from "../data.json";
import { FaBell, FaLocationDot, FaUserGroup } from "react-icons/fa6";
import { BiMessageRoundedDetail } from "react-icons/bi";
import { IoMdHeart, IoMdOptions } from "react-icons/io";
import photo from "../assets/Rectangle 100.png";
import { HiMiniXMark } from "react-icons/hi2";
import InterestComponent from "./InterestComponent";
import PersonalIdentity from "./PersonalIdentity";
import { PiBowlFoodFill } from "react-icons/pi";
import MySection from "./MySection";
import PopupChatbox from "../userDashboard/popupBoxes/PopupChatbox";
import PopupMatchbox from "./popupBoxes/popupMatchbox";
import PopupLikes from "./popupBoxes/PopupLikes";
import Notification from "./popupBoxes/Notification";
import ReportPopup from "./popupBoxes/ReportPopup";
import axios from "axios";
import { GoDotFill } from "react-icons/go";
import { useNavigate } from "react-router";

const UserDashboard = () => {
  const [activeComponent, setActiveComponent] = useState(null); // Tracks the active component
  const [userData, setUserData] = useState(null); // Logged-in user data
  const [matches, setMatches] = useState([]); // Matches fetched from the API
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0); // Current match index
  const [loadingMatches, setLoadingMatches] = useState(false); // Loading state for matches
  const navigate = useNavigate();

  const user = json.find((user) => user.id === 1);

  // Fetch user profile and matches
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
          setUserData(storedUser);
          return;
        }

        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login"); // Redirect if no token
          return;
        }

        const response = await axios.get(`http://localhost:3000/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        setUserData(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  // Fetch matches when userData is available
  useEffect(() => {
    const fetchMatches = async () => {
      if (!userData?.id) return;

      setLoadingMatches(true);
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `http://localhost:3000/matching/${userData.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log(response.data)
        setMatches(response.data);
      } catch (error) {
        console.error("Error fetching matches:", error);
      } finally {
        setLoadingMatches(false);
      }
    };

    fetchMatches();
  }, [userData?.id]);

  // Handle swipe (next match)
  const handleSwipe = () => {
    setCurrentMatchIndex((prev) => prev + 1);
  };

  // Calculate age from DOB
  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Toggle popup components
  const handleClick = (component) => {
    setActiveComponent((prev) => (prev === component ? null : component));
  };

  // Current match data
  const currentMatch = matches[currentMatchIndex];

  return (
    <div className="flex flex-col h-screen font-outfit" id="dashboard">
      <nav className="z-10 bg-white w-full flex items-center justify-center h-[12%]">
        <img src={mainLogo} className="w-20 pl-3 cursor-pointer" alt="logo" 
        onClick={() => (window.location.href = "/dashboard")}/>

        <div className="flex items-center justify-end pr-8 gap-x-12 w-[85%]">
          <div className="relative">
            <BiMessageRoundedDetail
              className={`text-2xl ${
                activeComponent === "message" ? "text-black" : "text-[#F24822]"
              }`}
              onClick={() => handleClick("message")}
            />
            {activeComponent === "message" && <PopupChatbox />}
          </div>

          <div className="relative">
            <FaUserGroup
              className={`text-2xl ${
                activeComponent === "group" ? "text-black" : "text-[#F24822]"
              }`}
              onClick={() => handleClick("group")}
            />
            {activeComponent === "group" && <PopupMatchbox />}
          </div>

          <div className="relative">
            <RiHeartsFill
              className={`text-2xl ${
                activeComponent === "hearts" ? "text-black" : "text-[#F24822]"
              }`}
              onClick={() => handleClick("hearts")}
            />
            {activeComponent === "hearts" && <PopupLikes />}
          </div>

          <div className="relative">
            <FaBell
              className={`text-2xl ${
                activeComponent === "bell" ? "text-black" : "text-[#F24822]"
              }`}
              onClick={() => handleClick("bell")}
            />
            {activeComponent === "bell" && <Notification />}
          </div>
        </div>
      </nav>

      {/* Background Picture */}
      <div className="relative w-full h-[100%] overflow-hidden">
        <img className="w-full" src={wedding} alt="wedding" />
      </div>

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500 to-orange-400 opacity-70"></div>

      {/* Main Section to View */}
      <div className="absolute flex justify-around items-center bg-transparent left-44 top-[16%] w-[80%] h-[32em]">
        <div className="bg-white w-[25%] rounded-3xl h-full">
          <MySection data={userData} />
        </div>

        {/* Dashboard with Picture */}
        <div className="relative bg-white w-[50em] rounded-3xl h-full">
          <IoMdOptions className="absolute left-[5%] top-5 text-4xl text-[#F24822]" />
          <ReportPopup />

          <div className="flex flex-col gap-y-4">
            {/* Profile Photo and Buttons */}
            <div className="flex items-center justify-center w-full gap-12 mt-20">
              {loadingMatches ? (
                <div className="text-center">Loading matches...</div>
              ) : currentMatch ? (
                <>
                  <div className="flex items-center justify-center w-24 h-24 rounded-full shadow-xl">
                    <HiMiniXMark
                      className="text-gray-500 cursor-pointer text-7xl"
                      onClick={handleSwipe}
                    />
                  </div>
                  <div
                    id="photo"
                    className="flex items-center justify-center overflow-hidden border-2 border-orange-600 rounded-xl h-60 w-44"
                  >
                    <img
                      src={currentMatch?.UploadPhoto?.[0]?.image_url}
                      alt=""
                      className="object-cover w-full h-full"
                    />
                  </div>
                  {/* <div id="photo" className="flex items-center justify-center border-2 border-orange-600 rounded-xl h-60">
                    <img
                      src={currentMatch?.UploadPhoto?.[0]?.image_url}
                      alt=""
                      className="w-44"
                    />
                  </div> */}
                  <div className="flex items-center justify-center w-24 h-24 rounded-full shadow-xl">
                    <IoMdHeart
                      className="text-7xl text-[#F24822] cursor-pointer"
                      onClick={handleSwipe}
                    />
                  </div>
                </>
              ) : (
                <div className="text-center">No more matches to show.</div>
              )}
            </div>

            {/* Name and Age */}
            <h1 className="text-3xl text-[#F24822] font-semibold text-center">
              {currentMatch?.fullname}{" "}
              <span className="text-3xl font-semibold text-black">
                {"- "}
                {calculateAge(currentMatch?.dob)}
              </span>
            </h1>

            {/* Interests */}
            <div className="flex justify-center gap-x-2">
              {currentMatch?.Interest?.slice(0, 5).map((interest, index) => (
                <InterestComponent key={index} name={interest.interest} />
              ))}
            </div>

            {/* Personal Identities */}
            <div className="absolute flex justify-center text-gray-700 gap-x-6 bottom-10 left-36">
              <PersonalIdentity
                icon=<FaLocationDot />
                name={currentMatch?.DemographicDetails?.[0]?.district?.name || "N/A"}
              />
              <PersonalIdentity
                icon=<GoDotFill />
                name={
                  currentMatch?.DemographicDetails?.[0]?.employmentStatus ||
                  "N/A"
                }
              />
              <PersonalIdentity
                icon=<GoDotFill />
                name={
                  currentMatch?.DemographicDetails?.[0]?.maritalStatus || "N/A"
                }
              />
              <PersonalIdentity
                icon=<GoDotFill />
                name={currentMatch?.FamilyDetails?.[0]?.religion || "N/A"}
              />
              <PersonalIdentity
                icon=<GoDotFill />
                name={
                  currentMatch?.DemographicDetails?.[0]?.dietPreference || "N/A"
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;

// import React, { useEffect, useState } from "react";
// import mainLogo from "../assets/main-logo.png";
// import wedding from "../assets/wedding.jpeg";
// import { RiHeartsFill } from "react-icons/ri";
// import json from "../data.json";
// import {
//   FaBell,
//   FaUserGroup,
// } from "react-icons/fa6";
// import { BiMessageRoundedDetail } from "react-icons/bi";

// import { IoMdHeart, IoMdOptions } from "react-icons/io";
// import photo from "../assets/Rectangle 100.png";
// import { HiMiniXMark } from "react-icons/hi2";
// import InterestComponent from "./InterestComponent";
// import PersonalIdentity from "./PersonalIdentity";
// import MySection from "./MySection";
// import PopupChatbox from "../userDashboard/popupBoxes/PopupChatbox";
// import PopupMatchbox from "./popupBoxes/popupMatchbox";
// import PopupLikes from "./popupBoxes/PopupLikes";
// import Notification from "./popupBoxes/Notification";
// import ReportPopup from "./popupBoxes/ReportPopup";
// import axios from "axios";
// import { GoDotFill } from "react-icons/go";
// import { useNavigate } from "react-router";

// const UserDashboard = () => {
//   const [activeComponent, setActiveComponent] = useState(null);
//   const [userData, setUserData]= useState(null)
//   const navigate= useNavigate()

//   // To display the fetched data
//   const [matches, setMatches] = useState([]);
//   const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
//   const [loadingMatches, setLoadingMatches] = useState(false);

//   const [isBoxVisible, setIsBoxVisible] = useState(false);

//   const user = json.find((user) => user.id === 1);

//   const toggleBox = () => {
//     setIsBoxVisible(!isBoxVisible);
//   };

//   const handleClick = (component) => {
//     setActiveComponent((prev) => (prev === component ? null : component)); // Toggle the same component or activate a new one
//   };
//   useEffect(() => {
//     const fetchMatches = async () => {
//       if (!userData?.id) return;

//       setLoadingMatches(true);
//       try {
//         const token = localStorage.getItem("token");
//         const response = await axios.get(
//           `http://localhost:3000/matching/${userData.id}`,
//           { headers: { Authorization: `Bearer ${token}` } }
//         );
//         setMatches(response.data);
//         console.log(response)
//       } catch (error) {
//         console.error("Error fetching matches:", error);
//       } finally {
//         setLoadingMatches(false);
//       }
//     };

//     fetchMatches();
//   }, [userData?.id]);
//   // useEffect(() => {
//   //   const fetchProfile = async () => {
//   //     try {
//   //       const storedUser = JSON.parse(localStorage.getItem("user"));
//   //       if (storedUser) {
//   //         setUserData(storedUser);
//   //         return;
//   //       }

//   //       const token = localStorage.getItem("token");
//   //       if (!token) {
//   //         navigate("/login");
//   //         return;
//   //       }

//   //       const response = await axios.get(`http://localhost:3000/auth/profile`, {
//   //         headers: { Authorization: `Bearer ${token}` },
//   //       });
//   //       const userId = response.data.id;
//   //       // console.log(userId)
//   //       console.log(response.data)
//   //       setUserData(response.data);

//   //       const matchResponse = await axios.get(`http://localhost:3000/matching/${userId}`
//   //       );
//   //       console.log(matchResponse.data)
//   //       setMatchingUsers(matchResponse)

//   //     } catch (error) {
//   //       console.log(error.response?.data || error.message);
//   //     }
//   //   };

//   //   fetchProfile();
//   // }, []);

//   // const handleNextUser = () => {
//   //   if (currentIndex < matchingUsers.length - 1) {
//   //     setCurrentIndex((prev) => prev + 1);
//   //   } else {
//   //     alert("No more users to display!");
//   //   }
//   // };

//   // // if (matchingUsers.length === 0) {
//   // //   return <div>Loading users...</div>;
//   // // }

//   // const currentUser = matchingUsers[currentIndex];

//   return (
//     <div className="flex flex-col h-screen font-outfit" id="dashboard">
//       <nav className="z-10 bg-white w-full flex items-center justify-center h-[12%]">
//         <img src={mainLogo} className="w-20 pl-3" alt="logo"  />

//         <div className="flex items-center justify-end pr-8 gap-x-12 w-[85%]">
//           {/* BiMessageRoundedDetail */}
//           <div className="relative">
//             <BiMessageRoundedDetail
//               className={`text-2xl ${
//                 activeComponent === "message" ? "text-black" : "text-[#F24822]"
//               }`}
//               onClick={() => handleClick("message")}
//             />
//             {activeComponent === "message" && <PopupChatbox />}
//           </div>

//           {/* FaUserGroup */}
//           <div className="relative">
//             <FaUserGroup
//               className={`text-2xl ${
//                 activeComponent === "group" ? "text-black" : "text-[#F24822]"
//               }`}
//               onClick={() => handleClick("group")}
//             />
//             {activeComponent === "group" && <PopupMatchbox />}
//           </div>

//           {/* RiHeartsFill */}
//           <div className="relative">
//             <RiHeartsFill
//               className={`text-2xl ${
//                 activeComponent === "hearts" ? "text-black" : "text-[#F24822]"
//               }`}
//               onClick={() => handleClick("hearts")}
//             />
//             {activeComponent === "hearts" && <PopupLikes />}
//           </div>

//           {/* FaBell */}
//           <div className="relative">
//             <FaBell
//               className={`text-2xl ${
//                 activeComponent === "bell" ? "text-black" : "text-[#F24822]"
//               }`}
//               onClick={() => handleClick("bell")}
//             />
//             {activeComponent === "bell" && <Notification />}
//           </div>
//         </div>
//       </nav>
//       {/* Background Picture  */}
//       <div className="relative w-full h-[100%] overflow-hidden ">
//         <img className="w-full " src={wedding} alt="wedding" />
//       </div>

//       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500 to-orange-400 opacity-70"></div>
//       {/* main Section to view  */}

//       <div className="absolute flex justify-around items-center bg-transparent left-44 top-[16%] w-[80%] h-[32em]  ">
//         <div className=" bg-white w-[25%] rounded-3xl h-full">
//           <MySection data={userData}/>
//         </div>
//         {/* Dashboard with picture  */}

//         <div className="relative bg-white w-[50em] rounded-3xl h-full">
//           <IoMdOptions className="absolute left-[5%] top-5 text-4xl text-[#F24822]  " />
//           <ReportPopup />
//           {/* <SlOptionsVertical className="absolute right-[5%] top-5 text-4xl text-[#F24822]  " /> */}
//           <div className="flex flex-col gap-y-4">
//             {/* profile photo and like btn and cross btn  */}
//             <div className="flex items-center justify-center w-full gap-12 mt-20 ">
//               <div className="flex items-center justify-center w-24 h-24 rounded-full shadow-xl">
//                 <HiMiniXMark className="text-gray-500 text-7xl" />
//               </div>
//               <div id="photo">
//                 <img src={photo} alt="" className="w-44" />
//               </div>
//               <div className="flex items-center justify-center w-24 h-24 rounded-full shadow-xl">
//                 <IoMdHeart className=" text-7xl text-[#F24822]" />
//               </div>
//             </div>
//             {/* name  */}
//             <h1 className="text-3xl text-[#F24822] font-semibold text-center">
//               {userData?.fullname}{" "}
//               <span className="text-3xl font-semibold text-black">
//                 {"- "}
//                 {user.age}
//               </span>
//             </h1>
//             <div className="flex justify-center gap-x-2">
//               <InterestComponent name={user.interest[0]} />
//               <InterestComponent name={user.interest[1]} />
//               <InterestComponent name={user.interest[2]} />
//               <InterestComponent name={user.interest[3]} />
//               <InterestComponent name={user.interest[4]} />
//             </div>
//             <div className="flex justify-center text-gray-700 gap-x-6 ">
//               <PersonalIdentity icon=<GoDotFill /> name="Student" />
//               <PersonalIdentity icon=<GoDotFill /> name="Single" />
//               <PersonalIdentity icon=<GoDotFill /> name="Hindu" />
//               <PersonalIdentity icon=<GoDotFill /> name="Non-Veg" />
//               <PersonalIdentity icon=<GoDotFill /> name="Smoker" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDashboard;
