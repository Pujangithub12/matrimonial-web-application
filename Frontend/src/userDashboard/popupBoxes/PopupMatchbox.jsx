import React, { useEffect, useState } from 'react'
import MatchComp from './popupComponent/MatchComp';

const PopupMatchbox = ({ userId }) => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // Fetch matches data when the component mounts
    const fetchMatches = async () => {
      try {
        const response = await fetch(`http://localhost:3000/matches/${userId}`);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        // const data = await response.json();
        console.log(response.data);
        setMatches(response.data);
      } catch (error) {
        console.error("Error fetching matches:", error);
      }
    };

    fetchMatches();
  }, [userId]); 

  return (
    <div className="absolute -left-32 mt-2 p-4 h-[520px] w-80 bg-white border border-gray-300 rounded">
      <h1 className="text-[#F24822] font-bold text-xl ml-1">Matches</h1>

      <ul className="flex flex-col font-semibold text-lg mt-5 w-full">
        {matches.map((match, index) => (
          <li key={index}>
            <MatchComp match={match} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PopupMatchbox