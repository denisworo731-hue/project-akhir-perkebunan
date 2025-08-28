// src/components/Sidebar.jsx
import React, { useState } from "react";
import menuData from "./menuData";
import "./Sidebar.css";

const Sidebar = () => {
    const [open, setOpen] = useState(false);
    
  return (
    <div className="sidebar">
      <div className="logo">QuickBoock</div>
      {menuData.map((section, index) => (
        <div key={index} className="menu-section">
          <h4 onClick={() => !open ? setOpen(true): setOpen(false)}>{section.title}</h4>
          {
            open ? (
                <ul>
            {section.items.map((item, idx) => (
              <li key={idx} className="menu-item">{item}</li>
            ))}
          </ul>
            ) : ""
          }
        </div>
      ))}
    </div>
  );
};

export default Sidebar;

