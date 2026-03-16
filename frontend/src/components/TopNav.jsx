import React from "react";
import './minScreen.css'
import { TbArrowsDiagonalMinimize2 } from "react-icons/tb";
import { FiMaximize2 } from "react-icons/fi";
import minimise from '../images/minimize.png'
import maximise from '../images/maximize.png'

const TopNav = ({ isMini, setIsMini }) => {
  return (
    <div className={`${isMini ? "min-navbar" : "max-navbar"}`}>
      {/* Title — left */}
      <div style={{ fontFamily: 'Montserrat', fontWeight: '680', fontSize: '18px', color: '#232323' }}>
        Video Call
      </div>

      {/* Minimize / Maximize button — RIGHT corner (flex space-between in max-navbar CSS) */}
      <div
        style={{
         
          width: '26px', height: '24px',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          borderRadius: '6px', cursor: 'pointer',
          flexShrink: 0,
        }}
        onClick={() => setIsMini(!isMini)}
        title={isMini ? "Expand" : "Minimize"}
      >
        {isMini ? <img src={maximise}/> : <img src={minimise}/>}
      </div>
    </div>
  );
};

export default TopNav;