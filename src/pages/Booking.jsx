import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    serviceType: searchParams.get('service') || '',
    destination: '',
    groupSize: 1,
    hotelRequired: false,
    foodRequired: false,
    tourManagerRequired: false,
    travelDateStart: '',
    travelDateEnd: '',
    specialRequirements: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        userId: currentUser.uid,
        userName: userProfile?.name || currentUser.displayName,
        userPhone: userProfile?.phone || '',
        serviceType: formData.serviceType,
        destination: formData.destination,
        groupSize: parseInt(formData.groupSize),
        hotelRequired: formData.hotelRequired,
        foodRequired: formData.foodRequired,
        tourManagerRequired: formData.tourManagerRequired,
        travelDates: { start: formData.travelDateStart, end: formData.travelDateEnd },
        specialRequirements: formData.specialRequirements,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      alert('Booking submitted successfully!');
      navigate('/my-bookings');
    } catch (err) {
      console.error(err);
      alert('Failed to submit booking.');
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <Navbar />
      <div className="booking-container">
        <h2>Book Your Tour</h2>
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Service Type</label>
            <select name="serviceType" value={formData.serviceType} onChange={handleChange} required>
              <option value="">Select Service</option>
              <option>School &amp; College Tour</option>
              <option>Industrial Visit</option>
              <option>Family &amp; Group Tour</option>
              <option>Inbound International Tourist</option>
            </select>
          </div>
          <div className="form-group">
            <label>Destination *</label>
            <input type="text" name="destination" value={formData.destination} onChange={handleChange} placeholder="Enter destination" required />
          </div>
          <div className="form-group">
            <label>Group Size *</label>
            <input type="number" name="groupSize" value={formData.groupSize} onChange={handleChange} min="1" required />
          </div>
          <div className="form-group">
            <label>Start Date *</label>
            <input type="date" name="travelDateStart" value={formData.travelDateStart} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>End Date *</label>
            <input type="date" name="travelDateEnd" value={formData.travelDateEnd} onChange={handleChange} required />
          </div>
          <div className="form-group toggles">
            <label className="toggle-label">
              <input type="checkbox" name="hotelRequired" checked={formData.hotelRequired} onChange={handleChange} />
              <span>🏨 Hotel Required</span>
            </label>
            <label className="toggle-label">
              <input type="checkbox" name="foodRequired" checked={formData.foodRequired} onChange={handleChange} />
              <span>🍽️ Food Required</span>
            </label>
            <label className="toggle-label">
              <input type="checkbox" name="tourManagerRequired" checked={formData.tourManagerRequired} onChange={handleChange} />
              <span>👤 Tour Manager Required</span>
            </label>
          </div>
          <div className="form-group">
            <label>Special Requirements</label>
            <textarea name="specialRequirements" value={formData.specialRequirements} onChange={handleChange} placeholder="Any special requirements..." rows="4" />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}
