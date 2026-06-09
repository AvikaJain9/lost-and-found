import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { MapPin, Calendar, Mail, Search, PackageOpen } from 'lucide-react';

type Item = {
  id: string;
  type: 'lost' | 'found';
  title: string;
  description: string;
  location: string;
  item_date: string;
  contact_info: string;
  image_url: string | null;
  created_at: string;
};

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'lost' | 'found'>('all');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      if (data) setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container">
      <div className="page-header">
        <h1>Recent Lost & Found Items</h1>
        <p>Browse through items reported around the campus or use the search to find something specific.</p>
      </div>

      <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px', position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            className="glass-input" 
            placeholder="Search items..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '48px' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className={`btn-primary ${filterType === 'all' ? '' : 'inactive'}`} style={{ opacity: filterType === 'all' ? 1 : 0.5 }} onClick={() => setFilterType('all')}>All</button>
          <button className={`btn-primary ${filterType === 'lost' ? '' : 'inactive'}`} style={{ opacity: filterType === 'lost' ? 1 : 0.5, backgroundColor: 'rgba(239, 68, 68, 0.2)' }} onClick={() => setFilterType('lost')}>Lost</button>
          <button className={`btn-primary ${filterType === 'found' ? '' : 'inactive'}`} style={{ opacity: filterType === 'found' ? 1 : 0.5, backgroundColor: 'rgba(16, 185, 129, 0.2)' }} onClick={() => setFilterType('found')}>Found</button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '64px 0' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Loading feed...</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="glass-panel" style={{ padding: '64px 20px', textAlign: 'center' }}>
          <PackageOpen size={64} style={{ color: 'var(--text-secondary)', margin: '0 auto 20px', opacity: 0.5 }} />
          <h2 style={{ marginBottom: '16px' }}>No Items Found</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            {searchTerm ? 'Try adjusting your search filters.' : 'There are currently no items reported.'}
          </p>
        </div>
      ) : (
        <div className="items-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="glass-card item-card">
              <div className="item-card-header">
                <span className={`item-badge ${item.type}`}>
                  {item.type}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {new Date(item.created_at).toLocaleDateString()}
                </span>
              </div>
              
              <h3 className="item-title">{item.title}</h3>
              <p className="item-description">{item.description}</p>
              
              {item.image_url && (
                <div style={{ marginBottom: '16px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', height: '150px' }}>
                  <img src={item.image_url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              
              <div className="item-meta">
                <div className="meta-row">
                  <MapPin size={16} />
                  <span>{item.location}</span>
                </div>
                <div className="meta-row">
                  <Calendar size={16} />
                  <span>{new Date(item.item_date).toLocaleDateString()}</span>
                </div>
                <div className="meta-row">
                  <Mail size={16} />
                  <span>{item.contact_info}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
