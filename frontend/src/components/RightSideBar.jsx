import React, { useState } from 'react'
import { IoIosChatboxes } from "react-icons/io";
import { MdSpeakerNotes } from "react-icons/md";
import { MdPerson } from "react-icons/md";
import { AiFillExclamationCircle } from "react-icons/ai";
import chat from '../images/chat-icon.png'; 
import trans from '../images/transc-icon.png';
import profile from '../images/profile.png';
import info from '../images/info-circle.png';
import './RightSideBar.css';
const RightSideBar = ({ activeSidebar, setActiveSidebar ,unreadChat}) => {
    const [selected, setSelected] = useState(null);
  
    return (
      <div>
        <div className='right-sidebar-container'>
          <div
            className={`rightsidebar-frame ${selected === "chat" ? "active" : ""}`}
            style={{position:'relative'}}
            onClick={() => setActiveSidebar(activeSidebar === "chat" ? null : "chat")}
          >
            <img src={chat} width='40%' height='40%'></img>
            {unreadChat && (
              <span style={{
                position: 'absolute',
                top: '8px',         // Adjust based on your icon's padding
                right: '8px',        // Adjust based on your icon's padding
                height: '10px',
                width: '10px',
                backgroundColor: '#ff4d4f', // Vibrant red
                borderRadius: '50%',
                 // Makes it "pop" against the icon
               
              }} />
            )}
          </div>
  
          <div
            className={`rightsidebar-frame ${selected === "notes" ? "active" : ""}`}
            onClick={() => setActiveSidebar(activeSidebar === "notes" ? null : "notes")}
          >
             <img src={trans} width='40%' height='40%'></img>
          </div>
  
          <div
            className={`rightsidebar-frame ${selected === "person" ? "active" : ""}`}
            onClick={() => setActiveSidebar(activeSidebar === "person" ? null : "person")}
          >
            <img src={profile} width='40%' height='40%'></img>
          </div>
  
          <div
            className={`rightsidebar-frame ${selected === "alert" ? "active" : ""}`}
            onClick={() => setActiveSidebar(activeSidebar === "alert" ? null : "alert")}
          >
            <img src={info} width='40%' height='40%'></img>
          </div>
        </div>
      </div>
    )
  }
  
  export default RightSideBar;