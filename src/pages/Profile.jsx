import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';

export default function Profile({ isCreating = false }) {
  const { currentUser, userProfile, setUserProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isCreating && userProfile) {
      setName(userProfile.name || '');
      setPhone(userProfile.phone || '');
      setPhotoURL(userProfile.photoURL || '');
    } else if (isCreating && currentUser) {
      setName(currentUser.displayName || '');
      setPhotoURL(currentUser.photoURL || '');
    }
  }, [userProfile, currentUser, isCreating]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone) return alert('Name and phone are required.');
    setLoading(true);
    try {
      const data = { name, phone, photoURL, email: currentUser.email, uid: currentUser.uid, updatedAt: new Date() };
      await setDoc(doc(db, 'users', currentUser.uid), data, { merge: true });
      setUserProfile(data);
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Failed to save profile.');
    }
    setLoading(false);
  };

  return (
    <div className="page">
      {!isCreating && <Navbar />}
      <div className="profile-container">
        <div className="profile-card">
          <h2>{isCreating ? 'Create Your Profile' : 'Edit Profile'}</h2>
          {photoURL && <img src={photoURL} alt="Profile" className="profile-photo" />}
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" required />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" required />
            </div>
            <div className="form-group">
              <label>Profile Photo URL</label>
              <input type="url" value={photoURL} onChange={e => setPhotoURL(e.target.value)} placeholder="https://..." />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : isCreating ? 'Create Profile' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
