import { useEffect, useState, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSettingsStore } from './store/useSettingsStore'
import AppLoader from './components/ui/AppLoader'
import RootLayout from './components/layout/RootLayout'
import ScrollToTop from './components/layout/ScrollToTop'
import ProtectedRoute from './routes/ProtectedRoute'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { PageSkeleton, AdminSkeleton, CourseDetailSkeleton } from './components/ui/Skeletons'
import { useAuthStore } from './store/useAuthStore'

// Lazy Page Imports
const Home = lazy(() => import('./pages/Home'))
const Courses = lazy(() => import('./pages/Courses'))
const CourseDetail = lazy(() => import('./pages/CourseDetail'))
const Services = lazy(() => import('./pages/Services'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/contact/Contact'))
const BookDemo = lazy(() => import('./pages/contact/BookDemo'))
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'))
const Products = lazy(() => import('./pages/Products/ProductsPage'))
const Careers = lazy(() => import('./pages/Careers'))
const Placements = lazy(() => import('./pages/Placements'))

// Lazy Admin Imports
const Login = lazy(() => import('./components/features/admin/Login'))
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'))
const Dashboard = lazy(() => import('./components/features/admin/Dashboard'))
const CourseList = lazy(() => import('./components/features/admin/courses/CourseList'))
const CourseAdd = lazy(() => import('./components/features/admin/courses/CourseAdd'))
const CourseEdit = lazy(() => import('./components/features/admin/courses/CourseEdit'))
const ActivityList = lazy(() => import('./components/features/admin/activities/ActivityList'))
const ActivityAdd = lazy(() => import('./components/features/admin/activities/ActivityAdd'))
const ActivityEdit = lazy(() => import('./components/features/admin/activities/ActivityEdit'))
const ReviewList = lazy(() => import('./components/features/admin/reviews/ReviewList'))
const ReviewAdd = lazy(() => import('./components/features/admin/reviews/ReviewAdd'))
const ReviewEdit = lazy(() => import('./components/features/admin/reviews/ReviewEdit'))
const CollaboratorList = lazy(() => import('./components/features/admin/collaborators/CollaboratorList'))
const CollaboratorAdd = lazy(() => import('./components/features/admin/collaborators/CollaboratorAdd'))
const CollaboratorEdit = lazy(() => import('./components/features/admin/collaborators/CollaboratorEdit'))
const PlacedStudentList = lazy(() => import('./components/features/admin/placedStudents/PlacedStudentList'))
const PlacedStudentAdd = lazy(() => import('./components/features/admin/placedStudents/PlacedStudentAdd'))
const PlacedStudentEdit = lazy(() => import('./components/features/admin/placedStudents/PlacedStudentEdit'))
const LeadsAdmin = lazy(() => import('./components/features/admin/LeadsAdmin'))
const TrashAdmin = lazy(() => import('./components/features/admin/trash/TrashAdmin'))
const CompanySettingsAdmin = lazy(() => import('./components/features/admin/settings/CompanySettingsAdmin'))
const CandidateApply = lazy(() => import('./pages/CandidateApply'))
const CandidatesAdmin = lazy(() => import('./components/features/admin/candidates/CandidatesAdmin'))
const JobList = lazy(() => import('./components/features/admin/jobs/JobList'))
const JobAdd = lazy(() => import('./components/features/admin/jobs/JobAdd'))
const JobEdit = lazy(() => import('./components/features/admin/jobs/JobEdit'))
const ApplicationsAdmin = lazy(() => import('./components/features/admin/jobs/ApplicationsAdmin'))
const AdminProfile = lazy(() => import('./components/features/admin/AdminProfile'))
const CertificatesCategoryPage = lazy(() => import('./components/features/admin/certificates/CertificatesCategoryPage'))
const FacultyCertificatesList = lazy(() => import('./components/features/admin/certificates/FacultyCertificatesList'))

function App() {
  const fetchSettings = useSettingsStore(state => state.fetchSettings)
  const settings = useSettingsStore(state => state.settings)
  const [bootstrapFinished, setBootstrapFinished] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await Promise.all([
          fetchSettings(),
          useAuthStore.getState().initializeAuth()
        ]);
      } catch (err) {
        console.error("Initial bootstrap failed:", err);
      } finally {
        // Ensure a minimum display of 1500ms for visual smoothness
        setTimeout(() => {
          setBootstrapFinished(true);
          // Unmount after CSS fadeout animation completes (500ms)
          setTimeout(() => {
            setShowLoader(false);
          }, 500);
        }, 1500);
      }
    };
    bootstrap();
  }, [fetchSettings])

  useEffect(() => {
    if (settings) {
      if (settings.metaTitle) {
        document.title = settings.metaTitle;
      }
      if (settings.metaDescription) {
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', settings.metaDescription);
        } else {
          const meta = document.createElement('meta');
          meta.name = 'description';
          meta.content = settings.metaDescription;
          document.head.appendChild(meta);
        }
      }
    }
  }, [settings])

  return (
    <>
      {showLoader && <AppLoader isFadeOut={bootstrapFinished} />}
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Main Public Website */}
          <Route path="/" element={<RootLayout />}>
            <Route index element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Home /></Suspense></ErrorBoundary>} />
            <Route path="courses" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Courses /></Suspense></ErrorBoundary>} />
            <Route path="courses/:slug" element={<ErrorBoundary><Suspense fallback={<CourseDetailSkeleton />}><CourseDetail /></Suspense></ErrorBoundary>} />
            <Route path="services" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Services /></Suspense></ErrorBoundary>} />
            <Route path="about" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><About /></Suspense></ErrorBoundary>} />
            <Route path="contact" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Contact /></Suspense></ErrorBoundary>} />
            <Route path="book-demo" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><BookDemo /></Suspense></ErrorBoundary>} />
            <Route path="demo" element={<Navigate to="/book-demo" replace />} />
            <Route path="apply" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><CandidateApply /></Suspense></ErrorBoundary>} />
            <Route path="curriculum" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><CurriculumPage /></Suspense></ErrorBoundary>} />
            <Route path="products" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Products /></Suspense></ErrorBoundary>} />
            <Route path="careers" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Careers /></Suspense></ErrorBoundary>} />
            <Route path="placements" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Placements /></Suspense></ErrorBoundary>} />
          </Route>

          {/* Admin Login */}
          <Route path="/admin/login" element={<ErrorBoundary><Suspense fallback={<PageSkeleton />}><Login /></Suspense></ErrorBoundary>} />

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><AdminLayout /></Suspense></ErrorBoundary>}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><Dashboard /></Suspense></ErrorBoundary>} />
              <Route path="courses" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CourseList /></Suspense></ErrorBoundary>} />
              <Route path="courses/add" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CourseAdd /></Suspense></ErrorBoundary>} />
              <Route path="courses/edit/:id" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CourseEdit /></Suspense></ErrorBoundary>} />
              <Route path="activities" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ActivityList /></Suspense></ErrorBoundary>} />
              <Route path="activities/add" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ActivityAdd /></Suspense></ErrorBoundary>} />
              <Route path="activities/edit/:id" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ActivityEdit /></Suspense></ErrorBoundary>} />
              <Route path="reviews" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ReviewList /></Suspense></ErrorBoundary>} />
              <Route path="reviews/add" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ReviewAdd /></Suspense></ErrorBoundary>} />
              <Route path="reviews/edit/:id" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ReviewEdit /></Suspense></ErrorBoundary>} />
              <Route path="collaborators" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CollaboratorList /></Suspense></ErrorBoundary>} />
              <Route path="collaborators/add" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CollaboratorAdd /></Suspense></ErrorBoundary>} />
              <Route path="collaborators/edit/:id" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CollaboratorEdit /></Suspense></ErrorBoundary>} />
              <Route path="placed-students" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><PlacedStudentList /></Suspense></ErrorBoundary>} />
              <Route path="placed-students/add" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><PlacedStudentAdd /></Suspense></ErrorBoundary>} />
              <Route path="placed-students/edit/:id" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><PlacedStudentEdit /></Suspense></ErrorBoundary>} />
              <Route path="leads" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><LeadsAdmin /></Suspense></ErrorBoundary>} />
              <Route path="candidates" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CandidatesAdmin /></Suspense></ErrorBoundary>} />
              <Route path="trash" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><TrashAdmin /></Suspense></ErrorBoundary>} />
              <Route path="settings" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CompanySettingsAdmin /></Suspense></ErrorBoundary>} />
              <Route path="profile" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><AdminProfile /></Suspense></ErrorBoundary>} />
              <Route path="certificates" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><CertificatesCategoryPage /></Suspense></ErrorBoundary>} />
              <Route path="certificates/fdp" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><FacultyCertificatesList /></Suspense></ErrorBoundary>} />

              {/* Jobs Admin routes */}
              <Route path="jobs" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><JobList /></Suspense></ErrorBoundary>} />
              <Route path="jobs/add" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><JobAdd /></Suspense></ErrorBoundary>} />
              <Route path="jobs/edit/:id" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><JobEdit /></Suspense></ErrorBoundary>} />
              <Route path="jobs/applications" element={<ErrorBoundary><Suspense fallback={<AdminSkeleton />}><ApplicationsAdmin /></Suspense></ErrorBoundary>} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
