export default function InvoiceModal({ booking, onClose }) {
  if (!booking) return null;
  const handlePrint = () => window.print();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content invoice" onClick={e => e.stopPropagation()}>
        <div className="invoice-header no-print">
          <h2>Invoice</h2>
          <div className="invoice-actions">
            <button onClick={handlePrint} className="btn-primary">🖨️ Print</button>
            <button onClick={onClose} className="btn-secondary">Close</button>
          </div>
        </div>
        <div className="invoice-body printable">
          <div className="invoice-logo">
            <h1>🌍 SafariOX</h1>
            <p>Travel Booking Invoice</p>
          </div>
          <hr />
          <div className="invoice-details">
            <div className="invoice-row">
              <span>Booking ID:</span><span>{booking.id}</span>
            </div>
            <div className="invoice-row">
              <span>Customer:</span><span>{booking.userName}</span>
            </div>
            <div className="invoice-row">
              <span>Phone:</span><span>{booking.userPhone}</span>
            </div>
            <div className="invoice-row">
              <span>Service:</span><span>{booking.serviceType}</span>
            </div>
            <div className="invoice-row">
              <span>Destination:</span><span>{booking.destination}</span>
            </div>
            <div className="invoice-row">
              <span>Group Size:</span><span>{booking.groupSize}</span>
            </div>
            <div className="invoice-row">
              <span>Travel Dates:</span><span>{booking.travelDates?.start} to {booking.travelDates?.end}</span>
            </div>
            <div className="invoice-row">
              <span>Hotel Required:</span><span>{booking.hotelRequired ? 'Yes' : 'No'}</span>
            </div>
            <div className="invoice-row">
              <span>Food Required:</span><span>{booking.foodRequired ? 'Yes' : 'No'}</span>
            </div>
            <div className="invoice-row">
              <span>Tour Manager:</span><span>{booking.tourManagerRequired ? 'Yes' : 'No'}</span>
            </div>
            <div className="invoice-row">
              <span>Status:</span><span>{booking.status}</span>
            </div>
            {booking.specialRequirements && (
              <div className="invoice-row">
                <span>Special Requirements:</span><span>{booking.specialRequirements}</span>
              </div>
            )}
          </div>
          <hr />
          <p className="invoice-footer">Thank you for choosing SafariOX. For queries, contact us at info@safariox.com</p>
        </div>
      </div>
    </div>
  );
}
