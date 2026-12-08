import React from 'react'
import ProfileInfo from './cards/ProfileInfo'
import { useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar';

const NavBar = () => {
  const navigate = useNavigate();
  const logOut = () => {
    navigate("/login")
  }
  return (
    <div className='bg-white flex items-center justify-between px-6 py-2 drop-shadow'>
      <h2 className='text-xl font-medium text-black py-2'>Notes</h2>
      <SearchBar/>
      <ProfileInfo logOut={logOut}/>
    </div>
  )
}

export default NavBar