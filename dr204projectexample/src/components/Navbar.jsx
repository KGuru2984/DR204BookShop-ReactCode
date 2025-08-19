
import '../styles/Navbar.css';
//import { FaUser } from "react-icons/fa"; 
import { FaUser, FaShoppingCart, FaSignInAlt, FaUserPlus, FaSignOutAlt, FaHome, FaUserShield, FaChevronDown } from "react-icons/fa"; 
import React, {useState} from 'react';

const Navbar = ({ onNavigate , userT, roleT}) => {
  const [showAdminMenu, setShowAdminMenu] = useState(false);
  console.log(roleT);
  return (
    
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => onNavigate('home')}>BookShop</div>
      <ul className="navbar-links">
        <li><span className="navbar-user"><FaUser className="user-icon" />{userT}</span></li>
        <li><button onClick={() => onNavigate('home')}><FaHome className='icon' />Home</button></li>
        {Number(roleT) === 0 && (
        <>
        <li><button onClick={() => onNavigate('register')}><FaUserPlus className="icon" />Register</button></li>
        <li><button onClick={() => onNavigate('login')}><FaSignInAlt className="icon" />Login</button></li>
        </>
        )}

        {(Number(roleT) === 1 || Number(roleT) === 2) && (
          <>
          <li><button onClick={() => onNavigate('cart')}><FaShoppingCart className="icon" />View Cart</button></li>
          <li><button onClick={() => onNavigate('logout')}> <FaSignOutAlt className="icon" />LogOut</button></li>
          </>
        )}

        {(Number(roleT) === 2) && (
          <>
            <li className="admin-menu">
            <button onClick={() => setShowAdminMenu(!showAdminMenu)}>
              <FaUserShield className="icon" /> Admin Menu <FaChevronDown />
            </button>
            {showAdminMenu && (
              <ul className="dropdown">
                <li onClick={() => onNavigate('manageUsers')}>Manage Users</li>
                <li onClick={() => onNavigate('viewReports')}>View Reports</li>
                <li onClick={() => onNavigate('settings')}>Settings</li>
              </ul>
            )}
          </li>
          </>
        )}
        
      </ul>
    </nav>
    
  );
};

export default Navbar;
