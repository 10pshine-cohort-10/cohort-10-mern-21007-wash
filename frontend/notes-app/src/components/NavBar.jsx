import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileInfo from "./cards/ProfileInfo";
import SearchBar from "./SearchBar";

const NavBar = ({ userInfo, onSearchNote, onClearSearch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const logOut = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSearch = () => {
    if (onSearchNote) onSearchNote(searchQuery);
  };

  const clearSearch = () => {
    setSearchQuery("");
    if (onClearSearch) onClearSearch();
  };

  return (
    <div className="bg-white flex items-center justify-between px-6 py-2 drop-shadow">
      <h2 className="text-xl font-medium text-black py-2">Notes</h2>
      {userInfo && (
        <SearchBar
          value={searchQuery}
          onChange={({ target }) => setSearchQuery(target.value)}
          handleSearch={handleSearch}
          onClearSearch={clearSearch}
        />
      )}
      {userInfo && <ProfileInfo logOut={logOut} userInfo={userInfo} />}
    </div>
  );
};

export default NavBar;
