import { useNavigate } from 'react-router-dom';

export default function ServiceCard({ title, description, icon, serviceType }) {
  const navigate = useNavigate();
  return (
    <div className="service-card" onClick={() => navigate(`/booking?service=${encodeURIComponent(serviceType)}`)}>
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn-primary">Book Now</button>
    </div>
  );
}
