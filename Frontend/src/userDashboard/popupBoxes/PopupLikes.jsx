import React, { useEffect, useState } from 'react';
import LikesComp from './popupComponent/LikesComp';
import axios from 'axios';

const PopupLikes = ({ userId }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        // Check for required values
        if (!userId) {
          console.error('No user found. Please log in.');
          return;
        }
        
        const token = localStorage.getItem('token');
        if (!token) {
          console.error('No token found. Please log in.');
          return;
        }

        // 1. Use template literals to include userId in the URL
        const response = await axios.get(
          `http://localhost:3000/notifications`, // Fixed URL
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        
        // 2. Verify response structure
        console.log('API Response:', response.data);
        setNotifications(response.data);
      } catch (error) {
        console.error('Error fetching notifications:', error.response?.data || error.message);
      }
    };

    if (userId) fetchNotifications();
  }, [userId]); // Re-fetch when userId changes

  return (
    <div className="absolute -right-4 mt-2 p-3 h-[520px] w-[25em] bg-white border border-gray-300 rounded">
      <h1 className="text-[#F24822] font-bold text-xl ml-1">Likes</h1>
      <ul className="flex flex-col font-semibold text-lg pl-2 mt-5 w-full gap-y-4">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <li key={notification.id}>
              <LikesComp name={notification.user?.name || "Unknown User"} />
            </li>
          ))
        ) : (
          <p className="text-gray-500 text-center mt-4">No notifications found</p>
        )}
      </ul>
    </div>
  );
};

export default PopupLikes;
// import React, { useEffect, useState } from 'react';
// import LikesComp from './popupComponent/LikesComp';
// import axios from 'axios';

// const PopupLikes = ({ userId }) => {
//   const [notifications, setNotifications] = useState([]);

//   // console.log("Received userId prop:", userId); // Debugging

//   useEffect(() => {
//     const fetchNotifications = async () => {
      
//       try {
//         if (!userId) {
//           console.error('No user found. Please log in.');
//           return;
//         }
//         const token = localStorage.getItem('token'); 
//         if (!token) {
//           console.error('No token found. Please log in.');
//           return;
//         }

//         const response = await axios.get("http://localhost:3000/notifications", {
//           headers: {
//             Authorization: `Bearer ${token}`, // Include the token in the request headers
//           },
//         });
//         console.log(response.data)
//         setNotifications(response.data);
//       } catch (error) {
//         console.error('Error fetching notifications:', error);
//       }
//     };

//     if (userId) {
//       fetchNotifications();
//     } else {
//       console.error('User ID is missing.');
//     }
//   }, [userId]);

//   // if (!userId) {
//   //   return <p>User ID is missing. Please log in.</p>;
//   // }

//   return (
//     <div className="absolute -right-4 mt-2 p-3 h-[520px] w-[25em] bg-white border border-gray-300 rounded">
//       <h1 className="text-[#F24822] font-bold text-xl ml-1">Likes</h1>
//       <ul className="flex flex-col font-semibold text-lg pl-2 mt-5 w-full gap-y-4">
//         {notifications.map((notification) => (
//           <li key={notification.id}>
//             <LikesComp name={notification.user.name} />
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default PopupLikes;