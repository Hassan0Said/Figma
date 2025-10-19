import React from "react";
import MyCourses from "./MyCourses";
import AccountSettings from "./AccountSettings";
const MainContent = ({ activeLink , setProfileImage }) => {
  return (
    <div className="main-content">
      {activeLink === "Dashboard" && (
        <div>
          <h2>Dashboard</h2>
          <p>Welcome to your Dashboard!</p>
        </div>
      )}

      {activeLink === "Create New Course" && (
        <div>
          <h2>Create New Course</h2>
          <p>Use this section to create a new course.</p>
        </div>
      )}

      {activeLink === "My Courses" && (
        <MyCourses />
      )}

      {activeLink === "Earning" && (
        <div>
          <h2>Earning</h2>
          <p>Check your earnings and statistics.</p>
        </div>
      )}

      {activeLink === "Settings" && (
        <AccountSettings setProfileImage={setProfileImage} />
      )}
    </div>
  );
};

export default MainContent;
