import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ManageUsers from './pages/ManageUsers';
import ManagePosts from './pages/ManagePosts';
import ManageCategories from './pages/ManageCategories';
import ManageComments from './pages/ManageComments';
import ManageFeedback from './pages/ManageFeedback';
import ManageFollowers from './pages/ManageFollowers';
import ManageAttachments from './pages/ManageAttachments';
import BlogSettings from './pages/BlogSettings';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <div className="d-flex">
      <Sidebar isOpen={isSidebarOpen} />
      <div className="main-content flex-grow-1">
        <Navbar toggleSidebar={toggleSidebar} />
        <div className="container-fluid p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<ManageUsers />} />
            <Route path="/posts" element={<ManagePosts />} />
            <Route path="/categories" element={<ManageCategories />} />
            <Route path="/comments" element={<ManageComments />} />
            <Route path="/feedback" element={<ManageFeedback />} />
            <Route path="/followers" element={<ManageFollowers />} />
            <Route path="/attachments" element={<ManageAttachments />} />
            <Route path="/settings" element={<BlogSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
