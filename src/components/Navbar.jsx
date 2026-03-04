import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { FiMenu, FiX, FiHome, FiCalendar, FiUser, FiSettings, FiLogOut } from 'react-icons/fi';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const ADMIN_EMAILS = ['admin@safariox.com'];
  const isAdmin = ADMIN_EMAILS.includes(currentUser?.email) || userProfile?.isAdmin === true;

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🌍 SafariOX</Link>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}><FiHome /> Home</Link>
        <Link to="/my-bookings" onClick={() => setMenuOpen(false)}><FiCalendar /> My Bookings</Link>
        <Link to="/profile" onClick={() => setMenuOpen(false)}><FiUser /> Profile</Link>
        {isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)}><FiSettings /> Admin</Link>}
        {currentUser && (
          <div className="nav-user">
            {userProfile?.photoURL && <img src={userProfile.photoURL} alt="avatar" className="nav-avatar" />}
            <span className="nav-username">{userProfile?.name || currentUser.displayName}</span>
            <button onClick={handleLogout} className="btn-logout"><FiLogOut /> Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}
