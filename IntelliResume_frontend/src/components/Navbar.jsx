import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinkClassName = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ease-in-out
     ${isActive
       ? 'bg-primary text-primary-content shadow-sm'
       : 'text-base-content hover:bg-base-300 hover:text-primary'
     }`;

  const mobileNavLinkClassName = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ease-in-out
     ${isActive
       ? 'bg-primary text-primary-content'
       : 'text-base-content hover:bg-base-300 hover:text-primary'
     }`;

  const menuItems = [
    { to: "/about", text: "About" },
    { to: "/services", text: "Services" },
    { to: "/contact", text: "Contact" },
  ];

  // Function to toggle and also handle focus if needed
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar bg-base-100 shadow-lg sticky top-0 z-50">
      <div className="navbar-start">
        {/* Mobile Menu Button */}
        <div className={`dropdown ${isMobileMenuOpen ? 'dropdown-open' : ''}`}> 
          <button
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
            className="btn btn-ghost lg:hidden mr-2"
            onClick={toggleMobileMenu} // Use the toggle function
          >
            {isMobileMenuOpen ? <FaTimes className="h-5 w-5"/> : <FaBars className="h-5 w-5" /> }
          </button>

          {isMobileMenuOpen && ( 
            <ul
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow-lg
                         absolute left-0 z-[51]" 
              onClick={() => setIsMobileMenuOpen(false)} // Close menu on item click
            >
              {menuItems.map(item => (
                <li key={item.to}>
                  <NavLink to={item.to} className={mobileNavLinkClassName}>
                    {item.text}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Brand Name */}
        <Link to={'/'} className="btn btn-ghost text-xl normal-case font-bold tracking-tight hover:bg-transparent text-primary">
          Intelli<span className="text-secondary">Resume</span>
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-1">
          {menuItems.map(item => (
            <li key={item.to}>
              <NavLink to={item.to} className={navLinkClassName}>
                {item.text}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end">
        <Link to="/LoginPage" className="btn btn-primary">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;