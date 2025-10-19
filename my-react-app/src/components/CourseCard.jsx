import React from "react";
import { StarIcon, UsersIcon, DotsIcon } from "./Icons";

const CourseCard = ({ image, title, rating, students, price, deletedPrice }) => {
  const formattedTitle = title
    .replace("Beginners:", "Beginners:\n")
    .replace("Programming", "Programming\n")
    .replace("Algorithms", "Algorithms\n");

  return (
      <div
        style={{
          width: "260px", 
          height: "430px",
          backgroundColor: "#FFFFFF",
          borderRadius: "12px",
          display: "flex",
          flexDirection: "column",
          marginBottom: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          gap: "16px",
        }}
      >
        
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "200px", objectFit: "cover", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}
      />

      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: "0 16px" }}>
        {/* Developments */}
        <div
          style={{
            width: "94px",
            height: "20px",
            backgroundColor: "#EBEBFF",
            color: "#342F98",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "4px 6px",
            fontFamily: "Inter",
            fontWeight: 500,
            fontSize: "10px",
            lineHeight: "12px",
            textTransform: "uppercase",
          }}
        >
          DEVELOPMENTS
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "Inter",
            fontWeight: 600,
            fontSize: "16px",
            lineHeight: "20px",
            color: "#1F2937",
            marginTop: "8px",
            whiteSpace: "pre-line",
          }}
        >
          {formattedTitle}
        </h3>

        <div style={{ width: "240px", height: "0px", borderBottom: "1px solid #E9EAF0", margin: "12px 0" }}></div>

        {/* Rating & Students */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <StarIcon style={{ width: "16px", height: "16px", color: "#FACC15" }} />
            <span style={{ fontFamily: "Inter", fontWeight: 500, fontSize: "14px", lineHeight: "20px", color: "#374151" }}>
              {rating.toFixed(1)}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <UsersIcon style={{ width: "16px", height: "16px", color: "#8C94A3" }} />
            <span style={{ fontFamily: "Inter", fontWeight: 400, fontSize: "14px", lineHeight: "22px", color: "#8C94A3" }}>
              {Number(students).toLocaleString()} students
            </span>
          </div>
        </div>

        <div style={{ width: "240px", height: "0px", borderBottom: "1px solid #E9EAF0", margin: "10px 0" }}></div>

        {/* Price */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontFamily: "Inter", fontWeight: 600, fontSize: "18px", lineHeight: "24px", color: "#FE7134" }}>
              ${price.toFixed(2)}
            </span>
            {deletedPrice && (
              <span style={{ fontFamily: "Inter", fontWeight: 400, fontSize: "14px", lineHeight: "22px", color: "#A1A5B3", textDecoration: "line-through" }}>
                ${deletedPrice.toFixed(2)}
              </span>
            )}
          </div>
          <DotsIcon style={{ width: "20px", height: "20px", color: "#6B7280", cursor: "pointer" }} />
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
