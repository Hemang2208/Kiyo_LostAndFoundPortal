import { useState } from 'react';
import { Search } from 'lucide-react';
import { mockItems } from '../data/mockItems.js';

const steps = ['open', 'in-progress', 'resolved'];

function TrackStatus() {
  const [trackingId, setTrackingId] = useState('KIYO-1025');
  const item = mockItems.find((entry) => entry.id.toLowerCase() === trackingId.toLowerCase());
  const activeIndex = item ? steps.indexOf(item.status) : -1;

  return (
    <div className="page form-page">
      <section className="page-title">
        <span className="eyebrow">Status tracker</span>
        <h1>Track an item or claim</h1>
      </section>

      <label className="tracking-search">
        <Search size={18} aria-hidden="true" />
        <input value={trackingId} onChange={(event) => setTrackingId(event.target.value)} placeholder="Enter tracking ID, e.g. KIYO-1025" />
      </label>

      {item ? (
        <section className="tracker-panel">
          <div>
            <span className="eyebrow">{item.id}</span>
            <h2>{item.title}</h2>
            <p>{item.location}</p>
          </div>
          <ol className="status-steps">
            {steps.map((step, index) => (
              <li key={step} className={index <= activeIndex ? 'complete' : ''}>
                <span>{index + 1}</span>
                {step.replace('-', ' ')}
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <p className="empty-state">No item found for that tracking ID.</p>
      )}
    </div>
  );
}

export default TrackStatus;
