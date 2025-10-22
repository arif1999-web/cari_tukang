import { useAuth } from '../context/AuthContext.jsx';

export default function Topbar() {
  const { user, logout } = useAuth();
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div />
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">{user?.name} ({user?.role})</span>
        <button
          onClick={logout}
          className="px-3 py-1.5 rounded bg-gray-900 text-white hover:bg-gray-800 text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
