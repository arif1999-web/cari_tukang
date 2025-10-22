import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function TeacherDashboard() {
  const { token } = useAuth();
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/teacher/classes', { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        setClasses(await res.json());
      }
    })();
  }, [token]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Guru - Kelas Saya</h1>
      <ul className="grid sm:grid-cols-2 gap-3">
        {classes.map((c) => (
          <li key={c.id} className="bg-white border rounded p-4">
            <div className="font-semibold">{c.name}</div>
            <div className="text-sm text-gray-600">Mapel: {c.subjects.join(', ')}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
