import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import Navbar from '../../components/Navbar';
import InvoiceModal from '../../components/InvoiceModal';

export default function AdminBookingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInvoice, setShowInvoice] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      const snap = await getDoc(doc(db, 'bookings', id));
      if (snap.exists()) setBooking({ id: snap.id, ...snap.data() });
      setLoading(false);
    };
    fetchBooking();
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    await updateDoc(doc(db, 'bookings', id), { status: newStatus });
    setBooking(prev => ({ ...prev, status: newStatus }));
    setUpdating(false);
  };

  const statusFlow = ['pending', 'confirmed', 'completed'];

  if (loading) return <div className="loading">Loading...</div>;
  if (!booking) return <div>Booking not found.</div>;

  return (
    <div className="page">
      <Navbar />
      <div className="admin-container">
        <button onClick={() => navigate('/admin/bookings')} className="btn-secondary back-btn">← Back</button>
        <h2>Booking Details</h2>
        <div className="booking-detail-card">
          <div className="detail-row"><span>Customer:</span><span>{booking.userName}</span></div>
          <div className="detail-row"><span>Phone:</span><span>{booking.userPhone}</span></div>
          <div className="detail-row"><span>Email:</span><span>{booking.email || 'N/A'}</span></div>
          <div className="detail-row"><span>Service:</span><span>{booking.serviceType}</span></div>
          <div className="detail-row"><span>Destination:</span><span>{booking.destination}</span></div>
          <div className="detail-row"><span>Group Size:</span><span>{booking.groupSize}</span></div>
          <div className="detail-row"><span>Travel Dates:</span><span>{booking.travelDates?.start} to {booking.travelDates?.end}</span></div>
          <div className="detail-row"><span>Hotel:</span><span>{booking.hotelRequired ? 'Yes' : 'No'}</span></div>
          <div className="detail-row"><span>Food:</span><span>{booking.foodRequired ? 'Yes' : 'No'}</span></div>
          <div className="detail-row"><span>Tour Manager:</span><span>{booking.tourManagerRequired ? 'Yes' : 'No'}</span></div>
          <div className="detail-row"><span>Special Req.:</span><span>{booking.specialRequirements || 'None'}</span></div>
          <div className="detail-row"><span>Status:</span><span className="status-text">{booking.status}</span></div>
        </div>
        <div className="status-actions">
          <h3>Update Status</h3>
          <div className="status-buttons">
            {statusFlow.map(s => (
              <button key={s} onClick={() => handleStatusUpdate(s)}
                className={`btn-status ${booking.status === s ? 'active' : ''}`}
                disabled={updating}>
                {s}
              </button>
            ))}
            <button onClick={() => handleStatusUpdate('cancelled')}
              className={`btn-status cancelled ${booking.status === 'cancelled' ? 'active' : ''}`}
              disabled={updating}>
              cancelled
            </button>
          </div>
        </div>
        <button onClick={() => setShowInvoice(true)} className="btn-primary">📄 Generate Invoice</button>
        {showInvoice && <InvoiceModal booking={booking} onClose={() => setShowInvoice(false)} />}
      </div>
    </div>
  );
}
