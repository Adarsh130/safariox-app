import Navbar from '../components/Navbar';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    title: 'School & College Tour',
    description: 'Educational trips for students with experienced guides, safe transportation, and memorable experiences.',
    icon: '🎓',
    serviceType: 'School & College Tour'
  },
  {
    title: 'Industrial Visit',
    description: 'Organized industrial visits for professional development and hands-on learning opportunities.',
    icon: '🏭',
    serviceType: 'Industrial Visit'
  },
  {
    title: 'Family & Group Tour',
    description: 'Tailored family adventures and group excursions with customized itineraries for all ages.',
    icon: '👨‍👩‍👧‍👦',
    serviceType: 'Family & Group Tour'
  },
  {
    title: 'Inbound International Tourist',
    description: 'Premium inbound tourism packages showcasing the best destinations with cultural experiences.',
    icon: '✈️',
    serviceType: 'Inbound International Tourist'
  }
];

export default function Home() {
  return (
    <div className="page">
      <Navbar />
      <div className="hero">
        <div className="hero-content">
          <h1>Explore the World with SafariOX</h1>
          <p>Premium travel experiences tailored for every journey</p>
        </div>
      </div>
      <div className="services-section">
        <h2>Our Services</h2>
        <div className="services-grid">
          {services.map(s => (
            <ServiceCard key={s.serviceType} {...s} />
          ))}
        </div>
      </div>
    </div>
  );
}
