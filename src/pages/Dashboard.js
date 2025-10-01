import React from "react";
import { FaUsers, FaFileAlt, FaFolder, FaRegCommentDots } from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    { title: "Total Users", value: 4, icon: <FaUsers />, color: "primary" },
    { title: "Total Posts", value: 2, icon: <FaFileAlt />, color: "success" },
    { title: "Categories", value: 3, icon: <FaFolder />, color: "warning" },
    { title: "Comments", value: 1, icon: <FaRegCommentDots />, color: "info" },
  ];

  return (
    <div className="dashboard">
      <h3 className="dashboard-title">Dashboard</h3>
      <div className="dashboard-cards">
        {stats.map((stat, index) => (
          <div className={`dashboard-card ${stat.color}`} key={index}>
            <div className="icon">{stat.icon}</div>
            <div className="info">
              <h4>{stat.title}</h4>
              <p>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
