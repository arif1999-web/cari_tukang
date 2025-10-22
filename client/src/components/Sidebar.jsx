import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const NavItem = ({ to, children }) => {
  const location = useLocation();
  const active = location.pathname.startsWith(to);
  return (
    <Link
      to={to}
      className={`block px-4 py-2 rounded hover:bg-white/70 ${active ? 'bg-white font-semibold' : 'text-gray-700'}`}
    >
      {children}
    </Link>
  );
};

export default function Sidebar() {
  const { user } = useAuth();
  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-white border-r border-gray-200 p-4 space-y-2">
      <div className="text-xl font-bold">E-Learning</div>
      <nav className="space-y-1">
        {user?.role === 'admin' && (
          <>
            <NavItem to="/admin">Dashboard</NavItem>
            <NavItem to="/admin/users">Pengguna</NavItem>
          </>
        )}
        {user?.role === 'teacher' && (
          <>
            <NavItem to="/teacher">Dashboard</NavItem>
            <NavItem to="/teacher/classes">Kelas Saya</NavItem>
          </>
        )}
        {user?.role === 'student' && (
          <>
            <NavItem to="/student">Dashboard</NavItem>
            <NavItem to="/student/schedule">Jadwal</NavItem>
            <NavItem to="/student/tasks">Tugas</NavItem>
            <NavItem to="/student/grades">Nilai</NavItem>
          </>
        )}
      </nav>
    </aside>
  );
}
