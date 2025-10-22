import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function StudentDashboard() {
  const { token } = useAuth();
  const [data, setData] = useState({ schedule: [], tasks: [], grades: [] });

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/student/overview', { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        setData(await res.json());
      }
    })();
  }, [token]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Siswa - Ringkasan</h1>

      <section>
        <h2 className="font-semibold mb-2">Jadwal</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {data.schedule.map((s, idx) => (
            <li key={idx} className="bg-white border rounded p-3 flex justify-between">
              <span>{s.day}</span>
              <span>{s.subject}</span>
              <span className="text-gray-600">{s.time}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Tugas</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {data.tasks.map((t) => (
            <li key={t.id} className="bg-white border rounded p-3 flex justify-between">
              <span>{t.title}</span>
              <span className="text-gray-600">{t.subject}</span>
              <span className="text-gray-600">{t.dueDate}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Nilai</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {data.grades.map((g, idx) => (
            <li key={idx} className="bg-white border rounded p-3 flex justify-between">
              <span>{g.subject}</span>
              <span className="font-semibold">{g.score}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
