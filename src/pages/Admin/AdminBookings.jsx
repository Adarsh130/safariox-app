import { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';
import Navbar from '../../components/Navbar';
import { useNavigate } from 'react-router-dom';

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setBookings(data);
      setFiltered(data);
      setLoading(false);
    };
    fetchBookings();
  }, []);

  useEffect(() => {
    let data = [...bookings];
    if (statusFilter !== 'all') data = data.filter(b => b.status === statusFilter);
    if (serviceFilter !== 'all') data = data.filter(b => b.serviceType === serviceFilter);
    setFiltered(data);
  }, [statusFilter, serviceFilter, bookings]);

  const services = ['School & College Tour', 'Industrial Visit', 'Family & Group Tour', 'Inbound International Tourist'];
  const statuses = ['pending', 'confirmed', 'completed', 'cancelled'];
  const statusColors = { pending: '#f59e0b', confirmed: '#10b981', completed: '#6366f1', cancelled: '#ef4444' };

  return (
    <div className="page">
      <Navbar />
      <div className="admin-container">
        <h2>All Bookings</h2>
        <div className="filters">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={serviceFilter} onChange={e => setServiceFilter(e.target.value)}>
            <option value="all">All Services</option>
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        {loading ? <div className="loading">Loading...</div> : (
          <div className="admin-bookings-table">
            {filtered.map(b => (
              <div key={b.id} className="admin-booking-row" onClick={() => navigate(`/admin/bookings/${b.id}`)}>
                <div><strong>{b.userName}</strong><br /><small>{b.serviceType}</small></div>
                <div>{b.destination}</div>
                <div>Group: {b.groupSize}</div>
                <span className="status-badge" style={{ background: statusColors[b.status] }}>{b.status}</span>
              </div>
            ))}
            {filtered.length === 0 && <p className="empty-state">No bookings found.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
