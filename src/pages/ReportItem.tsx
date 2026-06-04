import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ReportItem() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    type: 'lost',
    title: '',
    description: '',
    location: '',
    item_date: '',
    contact_info: '',
    image_url: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const { error } = await supabase.from('items').insert([
        {
          type: formData.type,
          title: formData.title,
          description: formData.description,
          location: formData.location,
          item_date: formData.item_date,
          contact_info: formData.contact_info,
          image_url: formData.image_url || null,
        }
      ]);

      if (error) throw error;

      setStatus('success');
      setFormData({
        type: 'lost',
        title: '',
        description: '',
        location: '',
        item_date: '',
        contact_info: '',
        image_url: ''
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong while submitting the report.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Report an Item</h1>
        <p>Did you lose something or find an item that belongs to someone else? Report it here.</p>
      </div>

      <div className="glass-panel" style={{ padding: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <CheckCircle2 size={64} style={{ color: 'var(--success)', margin: '0 auto 20px' }} />
            <h2 style={{ marginBottom: '16px' }}>Report Submitted Successfully!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Thank you for reporting. Your item has been added to our database and will be visible on the home feed shortly.
            </p>
            <button className="btn-primary" onClick={() => setStatus('idle')}>
              Submit Another Report
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {status === 'error' && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', padding: '16px', borderRadius: 'var(--radius-sm)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AlertCircle style={{ color: 'var(--danger)' }} />
                <p style={{ color: 'var(--danger)', margin: 0 }}>{errorMessage}</p>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Report Type</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="type" value="lost" checked={formData.type === 'lost'} onChange={handleChange} className="radio-input" />
                  I lost something
                </label>
                <label className="radio-label">
                  <input type="radio" name="type" value="found" checked={formData.type === 'found'} onChange={handleChange} className="radio-input" />
                  I found something
                </label>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="title" className="form-label">Item Name</label>
              <input type="text" id="title" name="title" required value={formData.title} onChange={handleChange} className="glass-input" placeholder="e.g., Blue Yeti Thermos" />
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">Description</label>
              <textarea id="description" name="description" required value={formData.description} onChange={handleChange} className="glass-input" placeholder="Provide detailed description (color, brand, distinguishing marks...)" />
            </div>

            <div className="form-group">
              <label htmlFor="location" className="form-label">Location (Lost/Found)</label>
              <input type="text" id="location" name="location" required value={formData.location} onChange={handleChange} className="glass-input" placeholder="e.g., Library 2nd Floor" />
            </div>

            <div className="form-group">
              <label htmlFor="item_date" className="form-label">Date</label>
              <input type="date" id="item_date" name="item_date" required value={formData.item_date} onChange={handleChange} className="glass-input" style={{ colorScheme: 'dark' }} />
            </div>

            <div className="form-group">
              <label htmlFor="contact_info" className="form-label">Contact Information</label>
              <input type="text" id="contact_info" name="contact_info" required value={formData.contact_info} onChange={handleChange} className="glass-input" placeholder="Email or Phone Number" />
            </div>

            <div className="form-group">
              <label htmlFor="image_url" className="form-label">Image URL (Optional)</label>
              <input type="text" id="image_url" name="image_url" value={formData.image_url} onChange={handleChange} className="glass-input" placeholder="https://example.com/image.jpg" />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : (
                <>
                  <Send size={18} />
                  Submit Report
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
