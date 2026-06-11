import { Link } from 'react-router-dom';
import { ArrowRight, Camera, CheckCircle2, Search } from 'lucide-react';
import heroImage from '../../Kiyo_IIIT.jpeg';
import ItemCard from '../components/ItemCard.jsx';
import StatCard from '../components/StatCard.jsx';
import { mockItems } from '../data/mockItems.js';

function Dashboard() {
  const openCount = mockItems.filter((item) => item.status === 'open').length;
  const inProgressCount = mockItems.filter((item) => item.status === 'in-progress').length;
  const resolvedCount = mockItems.filter((item) => item.status === 'resolved').length;

  return (
    <div className="page">
      <section className="hero">
        <img src={heroImage} alt="Community campus" />
        <div className="hero-content">
          <span className="eyebrow">Community lost and found</span>
          <h1>Kiyo Lost & Found Portal</h1>
          <p>Post items, search verified listings, submit claims, and track every recovery from open to resolved.</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/post">
              <Camera size={18} />
              Post an item
            </Link>
            <Link className="secondary-button" to="/items">
              <Search size={18} />
              Search listings
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Portal summary">
        <StatCard label="Open items" value={openCount} tone="blue" />
        <StatCard label="Claims active" value={inProgressCount} tone="gold" />
        <StatCard label="Resolved" value={resolvedCount} tone="green" />
      </section>

      <section className="workflow-band">
        <div>
          <Search size={22} />
          <h2>Search</h2>
          <p>Filter by category, item type, location, status, and keywords.</p>
        </div>
        <div>
          <Camera size={22} />
          <h2>Submit</h2>
          <p>Add contact details, description, location, date, and item image.</p>
        </div>
        <div>
          <CheckCircle2 size={22} />
          <h2>Resolve</h2>
          <p>Move items through open, in-progress, and resolved states.</p>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">Recent listings</span>
          <h2>Latest community reports</h2>
        </div>
        <Link className="text-link" to="/items">
          Browse all <ArrowRight size={16} />
        </Link>
      </section>

      <div className="item-grid">
        {mockItems.slice(0, 3).map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
