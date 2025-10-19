import React from 'react';
import { Nav } from 'react-bootstrap';
import '../App.css';
import { LogoIcon, DashboardIcon, CreateCourseIcon, MyCoursesIcon, EarningsIcon, SettingsIcon } from './Icons';

const Sidebar = ({ activeLink, setActiveLink }) => {
  return (
    <>
      <div className="sidebar-brand">
        <LogoIcon /> E-Tutor
      </div>

    <div className="sidebar">
        <Nav className="flex-column">
          <Nav.Link
            href="#Dashboard"
            className={`nav-link ${activeLink === "Dashboard" ? "active" : ""}`}
            onClick={() => setActiveLink("Dashboard")}
          >
            <DashboardIcon /> Dashboard
          </Nav.Link>

          <Nav.Link
            href="#Create-Course"
            className={`nav-link ${activeLink === "Create New Course" ? "active" : ""}`}
            onClick={() => setActiveLink("Create New Course")}
          >
            <CreateCourseIcon /> Create New Course
          </Nav.Link>

          <Nav.Link
            href="#My-Courses"
            className={`nav-link ${activeLink === "My Courses" ? "active" : ""}`}
            onClick={() => setActiveLink("My Courses")}
          >
            <MyCoursesIcon /> My Courses
          </Nav.Link>

          <Nav.Link
            href="#Earning"
            className={`nav-link ${activeLink === "Earning" ? "active" : ""}`}
            onClick={() => setActiveLink("Earning")}
          >
            <EarningsIcon /> Earning
          </Nav.Link>

          <Nav.Link
            href="#Settings"
            className={`nav-link ${activeLink === "Settings" ? "active" : ""}`}
            onClick={() => setActiveLink("Settings")}
          >
            <SettingsIcon /> Settings
          </Nav.Link>
      </Nav>
    </div>
    </>
  );
};

export default Sidebar;
