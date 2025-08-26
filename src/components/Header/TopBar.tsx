// src/components/Header/TopBar.tsx
import React from "react";
import { UserCircle } from "lucide-react";
import "./TopBar.css"; // import custom css for responsive padding

const TopBar: React.FC = () => {
  return (
    <div className="w-full border-b">
      <div className="flex items-center justify-between h-9 text-sm max-w-full topbar-padding">
        {/* Left Side */}
        <div className="flex items-center gap-1">
          <img
            src="https://flagcdn.com/pk.svg"
            alt="Pakistan Flag"
            className="w-6 h-4 object-cover"
          />
          <span className="ml-1 tracking-wide">PKR</span>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <span className="font-semibold leading-relaxed">Welcome!</span>
          <button
            className="flex items-center font-medium transition"
            style={{ color: "#31ab27" }}
          >
            <UserCircle size={20} />
            <span className="font-bold">Login/Register</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
