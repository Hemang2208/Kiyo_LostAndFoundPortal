import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';

const statusLabels = {
  open: 'Open',
  'in-progress': 'In progress',
  resolved: 'Resolved',
};

function ItemCard({ item }) {
  return (
    <article className="item-card">
      <img src={item.imageUrl} alt={item.title} />
      <div className="item-card-body">
        <div className="item-card-meta">
          <span className={`type-pill ${item.type}`}>{item.type}</span>
          <span className={`status ${item.status}`}>{statusLabels[item.status]}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="detail-row">
          <MapPin size={16} aria-hidden="true" />
          <span>{item.location}</span>
        </div>
        <div className="detail-row">
          <Calendar size={16} aria-hidden="true" />
          <span>{new Date(item.date).toLocaleDateString()}</span>
        </div>
        <Link className="text-link" to={`/items/${item.id}`}>
          View details
        </Link>
      </div>
    </article>
  );
}

export default ItemCard;
