export default function BookingCard({ booking, onViewDetail }) {
  const statusColors = {
    pending: '#f59e0b',
    confirmed: '#10b981',
    completed: '#6366f1',
    cancelled: '#ef4444'
  };

  return (
    <div className="booking-card">
      <div className="booking-header">
        <h3>{booking.serviceType}</h3>
        <span className="status-badge" style={{ background: statusColors[booking.status] || '#888' }}>
          {booking.status}
        </span>
      </div>
      <p><strong>Destination:</strong> {booking.destination}</p>
      <p><strong>Group Size:</strong> {booking.groupSize}</p>
      <p><strong>Travel Dates:</strong> {booking.travelDates?.start} to {booking.travelDates?.end}</p>
      <div className="booking-extras">
        {booking.hotelRequired && <span className="tag">🏨 Hotel</span>}
        {booking.foodRequired && <span className="tag">🍽️ Food</span>}
        {booking.tourManagerRequired && <span className="tag">👤 Tour Manager</span>}
      </div>
      {onViewDetail && (
        <button className="btn-secondary" onClick={() => onViewDetail(booking)}>View Details</button>
      )}
    </div>
  );
}
