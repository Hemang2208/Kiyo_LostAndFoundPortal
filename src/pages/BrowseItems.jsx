import { useEffect, useMemo, useState } from 'react';
import { Filter, Search } from 'lucide-react';
import ItemCard from '../components/ItemCard.jsx';
import { categories } from '../data/mockItems.js';
import { api } from '../services/api.js';

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getItems().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const text = `${item.title} ${item.description} ${item.location}`.toLowerCase();
      return (
        text.includes(query.toLowerCase()) &&
        (category === 'All' || item.category === category) &&
        (type === 'all' || item.type === type) &&
        (status === 'all' || item.status === status)
      );
    });
  }, [items, query, category, type, status]);

  return (
    <div className="page narrow">
      <section className="page-title">
        <span className="eyebrow">Search engine</span>
        <h1>Find lost and found items</h1>
      </section>

      <section className="filters-panel" aria-label="Item filters">
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by item, location, or detail" />
        </label>
        <label>
          <Filter size={16} aria-hidden="true" />
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Item type">
          <option value="all">Lost and found</option>
          <option value="lost">Lost only</option>
          <option value="found">Found only</option>
        </select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Item status">
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </section>

      {loading ? (
        <p className="empty-state">Loading listings...</p>
      ) : (
        <div className="item-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {!loading && filteredItems.length === 0 && <p className="empty-state">No matching items found.</p>}
    </div>
  );
}

export default BrowseItems;
