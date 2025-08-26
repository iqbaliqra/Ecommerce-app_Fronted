import React from "react";
import { ChevronDown, Search, Heart, ShoppingCart } from "lucide-react";
import Logo from "../../assets/logo.jpg";

const FreshFruitsHeader: React.FC = () => {
  return (
    <div className="w-full border-b bg-white shadow-sm">
      <div className="flex items-center" style={{paddingLeft:"8rem",paddingTop:'0.3rem'}}>
        {/* Logo */}
        <div className="flex items-center">
          <img src={Logo} alt="Logo" className="h-16 w-16 object-contain"/>
        </div>

        {/* All Categories Button */}
        <div className="flex" style={{paddingLeft:"15rem"}}>
        <button
          style={{ backgroundColor: "#2fad23" }}
          className="flex items-center justify-center gap-2 w-50 h-10 text-white font-medium rounded-md shadow-md hover:bg-green-700 transition-colors"
        >
          <span className="text-white">ALL CATEGORIES</span>
          <ChevronDown size={16} color="white" />
        </button>
        
        {/* Search Bar */}
        
          <input
            type="text"
            placeholder="Search Products.."
            className="flex-grow w-90 h-10 text-gray-700 placeholder-gray-400 outline-none"
            style={{ borderColor: "#eeeeee", borderWidth: "1px", paddingLeft: '1rem' }}
          />
          <div
            className="flex items-center justify-center h-10 w-10"
            style={{ backgroundColor: "#33aa25" }}
          >
            <Search size={16} color="white" />
          </div>
        </div>

        {/* Icons with Badges */}
        <div className="flex items-center gap-6 ml-4" style={{paddingLeft:"15rem"}}>
          {/* Heart Icon with Badge */}
          <div className="relative">
            <Heart size={24} className="text-gray-700 cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center" 
                  style={{ backgroundColor: "#26a313" }}>
              0
            </span>
          </div>
          
          {/* Shopping Cart Icon with Badge */}
          <div className="relative">
            <ShoppingCart size={24} className="text-gray-700 cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                  style={{ backgroundColor: "#26a313" }}>
              0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreshFruitsHeader;