import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Trash2, CheckCircle, Clock } from 'lucide-react';

type Item = {
  id: string;
  type: 'lost' | 'found';
  title: string;
  description: string;
  location: string;
  item_date: string;
  contact_info: string;
  status: 'active' | 'resolved';
  created_at: string;
};

export default function Admin() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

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

  const handleResolve = async (id: string) => {
    try {
      const { error } = await supabase
        .from('items')
        .update({ status: 'resolved' })
        .eq('id', id);

      if (error) throw error;
      setItems(items.map(item => item.id === id ? { ...item, status: 'resolved' } : item));
    } catch (error) {
      console.error('Error resolving item:', error);
      alert('Failed to resolve item.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this report permanently?')) return;
    
    try {
      const { error } = await supabase
        .from('items')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setItems(items.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Failed to delete item.');
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ textAlign: 'left' }}>
          <h1>Admin Dashboard</h1>
          <p>Manage all lost and found reports. Resolve completed cases or delete spam.</p>
        </div>
        <button 
          className="btn-primary" 
          style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
          onClick={async () => {
            await supabase.auth.signOut();
            window.location.href = '/login';
          }}
        >
          Sign Out
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '64px 0' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Loading reports...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="glass-panel" style={{ padding: '64px 20px', textAlign: 'center' }}>
          <CheckCircle size={64} style={{ color: 'var(--success)', margin: '0 auto 20px', opacity: 0.5 }} />
          <h2 style={{ marginBottom: '16px' }}>All Clear!</h2>
          <p style={{ color: 'var(--text-secondary)' }}>There are no reports to manage at this time.</p>
        </div>
      ) : (
        <div className="glass-table-container">
          <table className="glass-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Type</th>
                <th>Item Name</th>
                <th>Date Reported</th>
                <th>Contact</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.status === 'resolved' ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--success)', fontSize: '0.9rem' }}>
                        <CheckCircle size={14} /> Resolved
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#fbbf24', fontSize: '0.9rem' }}>
                        <Clock size={14} /> Active
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={`item-badge ${item.type}`}>
                      {item.type}
                    </span>
                  </td>
                  <td style={{ fontWeight: 500 }}>{item.title}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {item.contact_info}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {item.status === 'active' && (
                      <button 
                        className="btn-icon success" 
                        onClick={() => handleResolve(item.id)} 
                        title="Mark as Resolved"
                      >
                        <CheckCircle size={18} />
                      </button>
                    )}
                    <button 
                      className="btn-icon danger" 
                      onClick={() => handleDelete(item.id)} 
                      title="Delete Report"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
