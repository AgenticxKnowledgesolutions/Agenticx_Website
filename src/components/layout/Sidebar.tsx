import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import logoImg from '@/assets/images/logo/AgenticX-removebg-preview.png';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isActivitiesOpen, setIsActivitiesOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [isJobsOpen, setIsJobsOpen] = useState(false);
  const [isCollaboratorsOpen, setIsCollaboratorsOpen] = useState(false);
  const [isPlacedStudentsOpen, setIsPlacedStudentsOpen] = useState(false);
  const navigate = useNavigate();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const handleLogout = () => {
    clearAuth();
    navigate("/admin/login");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={onClose}
        />
      )}

      {/* Sidebar aside */}
      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={logoImg} alt="AgenticX Logo" style={{ height: '32px', width: 'auto', objectFit: 'contain' }} />
            <span>AgenticX Admin</span>
          </div>
          <button className="admin-close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin/dashboard"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/Dashboard')}
          >
            <span className="material-symbols-outlined">dashboard</span> Dashboard
          </NavLink>

          {/* Courses Collapsible Group */}
          <div className="admin-nav-group">
            <button className="admin-nav-link dropdown-toggle" onClick={() => setIsCoursesOpen(!isCoursesOpen)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">school</span> Courses
              </div>
              <span className={`material-symbols-outlined chevron ${isCoursesOpen ? 'rotated' : ''}`}>expand_more</span>
            </button>
            <div className={`admin-submenu ${isCoursesOpen ? 'open' : ''}`}>
              <NavLink
                to="/admin/courses"
                onClick={onClose}
                end
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/courses/CourseList')}
              >
                View Courses
              </NavLink>
              <NavLink
                to="/admin/courses/add"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/courses/CourseAdd')}
              >
                Add Course
              </NavLink>
            </div>
          </div>

          {/* Jobs Collapsible Group */}
          <div className="admin-nav-group">
            <button className="admin-nav-link dropdown-toggle" onClick={() => setIsJobsOpen(!isJobsOpen)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">work</span> Jobs
              </div>
              <span className={`material-symbols-outlined chevron ${isJobsOpen ? 'rotated' : ''}`}>expand_more</span>
            </button>
            <div className={`admin-submenu ${isJobsOpen ? 'open' : ''}`}>
              <NavLink
                to="/admin/jobs"
                onClick={onClose}
                end
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/jobs/JobList')}
              >
                View Jobs
              </NavLink>
              <NavLink
                to="/admin/jobs/add"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/jobs/JobAdd')}
              >
                Add Job
              </NavLink>
              <NavLink
                to="/admin/jobs/applications"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/jobs/ApplicationsAdmin')}
              >
                View Applications
              </NavLink>
            </div>
          </div>

          {/* Activities Collapsible Group */}
          <div className="admin-nav-group">
            <button className="admin-nav-link dropdown-toggle" onClick={() => setIsActivitiesOpen(!isActivitiesOpen)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">event</span> Activities
              </div>
              <span className={`material-symbols-outlined chevron ${isActivitiesOpen ? 'rotated' : ''}`}>expand_more</span>
            </button>
            <div className={`admin-submenu ${isActivitiesOpen ? 'open' : ''}`}>
              <NavLink
                to="/admin/activities"
                onClick={onClose}
                end
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/activities/ActivityList')}
              >
                View Activities
              </NavLink>
              <NavLink
                to="/admin/activities/add"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/activities/ActivityAdd')}
              >
                Add Activity
              </NavLink>
            </div>
          </div>

          {/* Reviews Collapsible Group */}
          <div className="admin-nav-group">
            <button className="admin-nav-link dropdown-toggle" onClick={() => setIsReviewsOpen(!isReviewsOpen)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">star</span> Reviews
              </div>
              <span className={`material-symbols-outlined chevron ${isReviewsOpen ? 'rotated' : ''}`}>expand_more</span>
            </button>
            <div className={`admin-submenu ${isReviewsOpen ? 'open' : ''}`}>
              <NavLink
                to="/admin/reviews"
                onClick={onClose}
                end
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/reviews/ReviewList')}
              >
                View Reviews
              </NavLink>
              <NavLink
                to="/admin/reviews/add"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/reviews/ReviewAdd')}
              >
                Add Review
              </NavLink>
            </div>
          </div>

          {/* Collaborators Collapsible Group */}
          <div className="admin-nav-group">
            <button className="admin-nav-link dropdown-toggle" onClick={() => setIsCollaboratorsOpen(!isCollaboratorsOpen)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">handshake</span> Collaborators
              </div>
              <span className={`material-symbols-outlined chevron ${isCollaboratorsOpen ? 'rotated' : ''}`}>expand_more</span>
            </button>
            <div className={`admin-submenu ${isCollaboratorsOpen ? 'open' : ''}`}>
              <NavLink
                to="/admin/collaborators"
                onClick={onClose}
                end
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/collaborators/CollaboratorList')}
              >
                View Collaborators
              </NavLink>
              <NavLink
                to="/admin/collaborators/add"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/collaborators/CollaboratorAdd')}
              >
                Add Collaborator
              </NavLink>
            </div>
          </div>

          {/* Placed Students Collapsible Group */}
          <div className="admin-nav-group">
            <button className="admin-nav-link dropdown-toggle" onClick={() => setIsPlacedStudentsOpen(!isPlacedStudentsOpen)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined">group</span> Placed Students
              </div>
              <span className={`material-symbols-outlined chevron ${isPlacedStudentsOpen ? 'rotated' : ''}`}>expand_more</span>
            </button>
            <div className={`admin-submenu ${isPlacedStudentsOpen ? 'open' : ''}`}>
              <NavLink
                to="/admin/placed-students"
                onClick={onClose}
                end
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/placedStudents/PlacedStudentList')}
              >
                View Placed Students
              </NavLink>
              <NavLink
                to="/admin/placed-students/add"
                onClick={onClose}
                className={({ isActive }) => isActive ? "admin-sub-link active" : "admin-sub-link"}
                onMouseEnter={() => import('@/components/features/admin/placedStudents/PlacedStudentAdd')}
              >
                Add Placed Student
              </NavLink>
            </div>
          </div>

          <a
            href="https://agenticx-poster.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="admin-nav-link"
          >
            <span className="material-symbols-outlined">add_photo_alternate</span> Create Poster
          </a>

          <NavLink
            to="/admin/leads"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/LeadsAdmin')}
          >
            <span className="material-symbols-outlined">leaderboard</span> Leads
          </NavLink>

          <NavLink
            to="/admin/candidates"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/candidates/CandidatesAdmin')}
          >
            <span className="material-symbols-outlined">assignment_ind</span> Candidates
          </NavLink>

          <NavLink
            to="/admin/certificates"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/certificates/CertificatesCategoryPage')}
          >
            <span className="material-symbols-outlined">workspace_premium</span> Certificates
          </NavLink>

          <NavLink
            to="/admin/trash"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/trash/TrashAdmin')}
          >
            <span className="material-symbols-outlined">delete</span> Trash
          </NavLink>

          <NavLink
            to="/admin/profile"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/AdminProfile')}
          >
            <span className="material-symbols-outlined">person</span> Admin Profile
          </NavLink>

          <NavLink
            to="/admin/settings"
            onClick={onClose}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
            onMouseEnter={() => import('@/components/features/admin/settings/CompanySettingsAdmin')}
          >
            <span className="material-symbols-outlined">settings</span> Company Settings
          </NavLink>

        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-logout-btn" onClick={handleLogout}>
            <span className="material-symbols-outlined">logout</span> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
