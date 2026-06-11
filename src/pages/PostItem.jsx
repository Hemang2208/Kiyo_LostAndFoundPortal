import { useState } from 'react';
import { ImagePlus, Send } from 'lucide-react';
import { categories } from '../data/mockItems.js';
import { api } from '../services/api.js';

const initialForm = {
  title: '',
  type: 'lost',
  category: 'Electronics',
  location: '',
  date: '',
  contactName: '',
  contactEmail: '',
  description: '',
  image: null,
};

function PostItem() {
  const [form, setForm] = useState(initialForm);
  const [submittedItem, setSubmittedItem] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) payload.append(key, value);
    });

    const result = await api.createItem(payload);
    setSubmittedItem(result);
    setForm(initialForm);
    setIsSubmitting(false);
  }

  return (
    <div className="page form-page">
      <section className="page-title">
        <span className="eyebrow">New report</span>
        <h1>Post a lost or found item</h1>
      </section>

      {submittedItem && (
        <div className="success-banner" role="status">
          Item submitted successfully. Tracking ID: <strong>{submittedItem.id}</strong>
        </div>
      )}

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="segmented-control" aria-label="Report type">
          <button type="button" className={form.type === 'lost' ? 'selected' : ''} onClick={() => updateField('type', 'lost')}>
            Lost
          </button>
          <button type="button" className={form.type === 'found' ? 'selected' : ''} onClick={() => updateField('type', 'found')}>
            Found
          </button>
        </div>

        <div className="form-grid">
          <label>
            Item title
            <input required value={form.title} onChange={(event) => updateField('title', event.target.value)} placeholder="e.g. Black earbuds" />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(event) => updateField('category', event.target.value)}>
              {categories.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Location
            <input required value={form.location} onChange={(event) => updateField('location', event.target.value)} placeholder="Where it was lost/found" />
          </label>
          <label>
            Date
            <input required type="date" value={form.date} onChange={(event) => updateField('date', event.target.value)} />
          </label>
          <label>
            Contact name
            <input required value={form.contactName} onChange={(event) => updateField('contactName', event.target.value)} placeholder="Your name or desk name" />
          </label>
          <label>
            Contact email
            <input required type="email" value={form.contactEmail} onChange={(event) => updateField('contactEmail', event.target.value)} placeholder="name@example.com" />
          </label>
        </div>

        <label>
          Description
          <textarea required rows="5" value={form.description} onChange={(event) => updateField('description', event.target.value)} placeholder="Add identifying details that help verify ownership." />
        </label>

        <label className="file-input">
          <ImagePlus size={20} aria-hidden="true" />
          <span>{form.image ? form.image.name : 'Upload item photo'}</span>
          <input type="file" accept="image/*" onChange={(event) => updateField('image', event.target.files[0])} />
        </label>

        <button className="primary-button submit-button" type="submit" disabled={isSubmitting}>
          <Send size={18} />
          {isSubmitting ? 'Submitting...' : 'Submit report'}
        </button>
      </form>
    </div>
  );
}

export default PostItem;
