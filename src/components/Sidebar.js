import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaTachometerAlt, FaUsers, FaRegCommentDots, 
  FaFolder, FaFileAlt, FaPaperclip, FaCog, FaComments 
} from 'react-icons/fa';

function Sidebar({ isOpen }) {
  return (
    <div className={`sidebar bg-dark text-white ${isOpen ? 'open' : 'collapsed'}`}>
      <h2 className="p-3 sidebar-title">{isOpen && "AdminPanel"}</h2>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/">
            <FaTachometerAlt style={{ marginRight: '10px' }} />
            {isOpen && <span>Dashboard</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/users">
            <FaUsers style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Users</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/posts">
            <FaFileAlt style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Posts</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/categories">
            <FaFolder style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Categories</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/comments">
            <FaRegCommentDots style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Comments</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/feedback">
            <FaComments style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Feedback</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/followers">
            <FaUsers style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Followers</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/attachments">
            <FaPaperclip style={{ marginRight: '10px' }} />
            {isOpen && <span>Manage Attachments</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/settings">
            <FaCog style={{ marginRight: '10px' }} />
            {isOpen && <span>Blog Settings</span>}
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
