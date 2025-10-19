import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import React, {useState } from "react";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
const App = () => {
    const [activeLink, setActiveLink] = useState("Dashboard"); 
    const [profileImage, setProfileImage] = useState(null);
  return (
    <>
      <Sidebar activeLink={activeLink} setActiveLink={setActiveLink} />
      <Navbar activeLink={activeLink} profileImage={profileImage}/>
      <MainContent activeLink={activeLink} setProfileImage={setProfileImage}/>
      </>
  );
};

export default App;