import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Send } from 'lucide-react';
import { api } from '../services/api.js';

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [claim, setClaim] = useState({ claimantName: '', claimantEmail: '', proof: '' });
  const [claimStatus, setClaimStatus] = useState(null);

  useEffect(() => {
    api.getItem(id).then(setItem);
  }, [id]);

  async function handleClaimSubmit(event) {
    event.preventDefault();
    const result = await api.createClaim(id, claim);
    setClaimStatus(result);
    setClaim({ claimantName: '', claimantEmail: '', proof: '' });
  }

  if (!item) {
    return <p className="empty-state">Loading item details...</p>;
  }

  return (
    <div className="page details-page">
      <Link className="text-link back-link" to="/items">
        <ArrowLeft size={16} />
        Back to listings
      </Link>

      <section className="details-layout">
        <div className="details-media">
          <img src={item.imageUrl} alt={item.title} />
        </div>
        <div className="details-content">
          <div className="item-card-meta">
            <span className={`type-pill ${item.type}`}>{item.type}</span>
            <span className={`status ${item.status}`}>{item.status.replace('-', ' ')}</span>
          </div>
          <h1>{item.title}</h1>
          <p>{item.description}</p>
          <div className="detail-row">
            <MapPin size={17} aria-hidden="true" />
            <span>{item.location}</span>
          </div>
          <div className="detail-row">
            <Mail size={17} aria-hidden="true" />
            <span>{item.contactName} · {item.contactEmail}</span>
          </div>
        </div>
      </section>

      <form className="form-card compact" onSubmit={handleClaimSubmit}>
        <div className="section-heading compact-heading">
          <div>
            <span className="eyebrow">Claim request</span>
            <h2>Verify ownership</h2>
          </div>
        </div>
        {claimStatus && (
          <div className="success-banner" role="status">
            Claim submitted. Status: <strong>{claimStatus.status}</strong>
          </div>
        )}
        <div className="form-grid">
          <label>
            Your name
            <input required value={claim.claimantName} onChange={(event) => setClaim({ ...claim, claimantName: event.target.value })} />
          </label>
          <label>
            Your email
            <input required type="email" value={claim.claimantEmail} onChange={(event) => setClaim({ ...claim, claimantEmail: event.target.value })} />
          </label>
        </div>
        <label>
          Ownership proof
          <textarea required rows="4" value={claim.proof} onChange={(event) => setClaim({ ...claim, proof: event.target.value })} placeholder="Describe a private detail, serial number, or identifying mark." />
        </label>
        <button className="primary-button submit-button" type="submit">
          <Send size={18} />
          Submit claim
        </button>
      </form>
    </div>
  );
}

export default ItemDetails;
