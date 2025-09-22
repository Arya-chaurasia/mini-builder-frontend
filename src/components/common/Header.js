import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import { logout } from "../../redux/slices/authSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAuthenticated = useSelector((state) => state?.auth?.isAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-gray-500 text-white py-2 px-6 flex justify-between items-center shadow-md">
      <div className="flex items-center space-x-4">
      
        <h1 className="text-2xl font-bold">PageBuilder</h1>
      </div>

      {isAuthenticated && (
        <div className="flex items-center space-x-6">
          <button onClick={toggleMenu} className="relative">
            <BsThreeDotsVertical
              size={24}
              className="text-white hover:text-gray-200"
            />
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg py-2 border border-gray-200">
                <button
                  onClick={handleLogout}
                  className="block w-full px-4 py-2 text-gray-800 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
