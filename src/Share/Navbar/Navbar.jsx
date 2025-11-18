import { Link, NavLink } from "react-router";
import "./NavBar.css";
import useAuth from "../../Hook/useAuth";
import useAdmin from "../../Hook/useAdmin";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [isAdmin, isAdminPending] = useAdmin();

if (isAdminPending) {
  return <div className="loading-spinner"></div>; 
}


  const handleLogout = () => {
    logOut().catch((error) => console.log(error));
  };

  const navOption = (
    <>
      <li>
        <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Home
        </NavLink>
      </li>

      <li>
        <NavLink to="/products" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Products
        </NavLink>
      </li>

      <li>
        <NavLink to="/contactUs" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Contact Us
        </NavLink>
      </li>

      <li>
        <NavLink to="/faq" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          FAQ
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar">
      {/* Left Section */}
      <div className="navbar-start">
        {/* Mobile Menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navOption}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl text-[#1A2A80]">AppVenture</a>
      </div>

      {/* Center Section (Desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navOption}</ul>
      </div>

      {/* Right Section */}
      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt={user?.displayName || "User"}
                  src={
                    user?.photoURL ||
                    "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  }
                />
              </div>
            </div>

            {/* Dynamic Menu */}
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <span className="font-bold">{user?.displayName || "User"}</span>
              </li>

              {/* ADMIN DASHBOARD */}
              {isAdmin && (
                <li>
                  <Link to="/dashboard/adminHome">Admin Dashboard</Link>
                </li>
              )}

              {/* USER DASHBOARD */}
              {!isAdmin && (
                <li>
                  <Link to="/dashboard/userHome">User Dashboard</Link>
                </li>
              )}

              {/* Common Logout */}
              <li>
                <button className="btn btn-ghost" onClick={handleLogout}>Log Out</button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="nav-link">Login</Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
