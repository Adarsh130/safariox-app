import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ pending: 0, confirmed: 0, completed: 0, cancelled: 0, total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const snap = await getDocs(collection(db, 'bookings'));
      const counts = { pending: 0, confirmed: 0, completed: 0, cancelled: 0, total: 0 };
      snap.docs.forEach(d => {
        const s = d.data().status;
        counts.total++;
        if (counts[s] !== undefined) counts[s]++;
      });
      setStats(counts);
      setLoading(false);
    };
    fetchStats();
  }, []);

  return (
    <div className="page">
      <Navbar />
      <div className="admin-container">
        <h2>Admin Dashboard</h2>
        {loading ? <div className="loading">Loading...</div> : (
          <>
            <div className="stats-grid">
              <div className="stat-card total"><h3>{stats.total}</h3><p>Total Bookings</p></div>
              <div className="stat-card pending"><h3>{stats.pending}</h3><p>Pending</p></div>
              <div className="stat-card confirmed"><h3>{stats.confirmed}</h3><p>Confirmed</p></div>
              <div className="stat-card completed"><h3>{stats.completed}</h3><p>Completed</p></div>
              <div className="stat-card cancelled"><h3>{stats.cancelled}</h3><p>Cancelled</p></div>
            </div>
            <Link to="/admin/bookings" className="btn-primary admin-link">View All Bookings →</Link>
          </>
        )}
      </div>
    </div>
  );
}
