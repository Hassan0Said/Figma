import React from "react";
import "../App.css";
import { SearchIcon, NotificationIcon } from "./Icons";
import Nav_Photo from "../assets/Nav_Photo.jpg";

const CustomNavbar = ({ activeLink , profileImage }) => { 
  return (
    <nav className="custom-navbar">
      <div className="nav-texts">
        <div className="nav-greeting">Good Morning</div>
        <div className="nav-title">{activeLink}</div> 
      </div>

      <div className="nav-search-section">
        <div className="search-container">
          <SearchIcon />
          <input type="text" placeholder="Search" />
        </div>

        <div className="notif-box">
          <NotificationIcon />
        </div>

        <img src={profileImage || Nav_Photo} alt="User" className="nav-photo" />
      </div>
    </nav>
  );
};

export default CustomNavbar;
