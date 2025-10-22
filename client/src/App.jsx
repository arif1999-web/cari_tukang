import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import TeacherDashboard from './pages/teacher/TeacherDashboard.jsx';
import StudentDashboard from './pages/student/StudentDashboard.jsx';
import AppLayout from './components/AppLayout.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

function PrivateRoute({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={`/${user.role}`} replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <PrivateRoute roles={["admin"]}>
                <AppLayout>
                  <AdminDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <PrivateRoute roles={["admin"]}>
                <AppLayout>
                  <AdminDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/teacher"
            element={
              <PrivateRoute roles={["teacher"]}>
                <AppLayout>
                  <TeacherDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/teacher/classes"
            element={
              <PrivateRoute roles={["teacher"]}>
                <AppLayout>
                  <TeacherDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/student"
            element={
              <PrivateRoute roles={["student"]}>
                <AppLayout>
                  <StudentDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/student/schedule"
            element={
              <PrivateRoute roles={["student"]}>
                <AppLayout>
                  <StudentDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/student/tasks"
            element={
              <PrivateRoute roles={["student"]}>
                <AppLayout>
                  <StudentDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/student/grades"
            element={
              <PrivateRoute roles={["student"]}>
                <AppLayout>
                  <StudentDashboard />
                </AppLayout>
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
