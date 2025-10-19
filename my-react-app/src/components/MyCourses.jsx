import React, { useState } from "react";
import oneImg from "../assets/one.png";
import twoImg from "../assets/two.png";
import threeImg from "../assets/three.png";
import fourImg from "../assets/four.png";
import { SearchIcon, ArrowDownIcon } from "./Icons";
import CourseCard from "./CourseCard";
import "../App.css";

const MyCourses = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Latest");

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleSelect = (option) => {
    setSelectedSort(option);
    setIsDropdownOpen(false);
  };

  const courses = [
    {
      image: oneImg,
      title: "Premiere Pro CC for Beginners: Video Editing in Premiere",
      rating: 4.9,
      students: 982941,
      price: 24.0,
    },
    {
      image: twoImg,
      title: "Learn Python Programming Masterclass",
      rating: 4.0,
      students: 51123,
      price: 49.0,
    },
    {
      image: threeImg,
      title: "Data Structures & Algorithms Essentials (2021)",
      rating: 4.5,
      students: 197637,
      price: 23.0,
      deletedPrice: 35.0,
    },
    {
      image: fourImg,
      title: "Machine Learning A-Z™: Hands-On Python & R In Data Science",
      rating: 4.7,
      students: 211434,
      price: 89.0,
    },
  ];

  return (
    <div className="main-couse">
      {/* Search & Sort */}
      <div className="search-sort-section">
        <div className="search-box-section">
          <label className="search-label">Search:</label>
          <div className="main-search-container">
            <SearchIcon />
            <input type="text" placeholder="Search courses..." />
          </div>
        </div>

        <div className="sort-box-section">
          <label className="sort-label">Sort by:</label>
          <div className="sort-dropdown" onClick={toggleDropdown}>
            <span>{selectedSort}</span>
            <ArrowDownIcon />
          </div>

          {isDropdownOpen && (
            <div className="dropdown-options">
              <div onClick={() => handleSelect("Latest")}>Latest</div>
              <div onClick={() => handleSelect("Oldest")}>Oldest</div>
            </div>
          )}
        </div>
      </div>

      {/* Cards Section */}
      <div
        className="cards-section"
        style={{
          display: "flex",
          justifyContent: "space-around", 
          gap: "16px",
          marginTop: "24px",
          flexWrap: "nowrap",
        }}
      >
        {courses.map((course, index) => (
          <CourseCard
            key={index}
            image={course.image}
            title={course.title}
            rating={course.rating}
            students={course.students}
            price={course.price}
            deletedPrice={course.deletedPrice} 
          />
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
