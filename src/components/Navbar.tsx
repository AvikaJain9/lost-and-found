import { Link, useLocation } from 'react-router-dom';
import { Search, PlusCircle, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navLinkStyle = (path: string) => {
    const isActive = location.pathname === path;
    return `nav-link ${isActive ? 'active' : ''}`;
  };

  return (
    <nav className="glass-panel navbar">
      <div className="container nav-container">
        <Link to="/" className="brand">
          <Search className="brand-icon" />
          <span className="brand-text">Lost & Found</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={navLinkStyle('/')}>Browse Items</Link>
          <Link to="/report" className={navLinkStyle('/report')}>
            <PlusCircle size={18} />
            <span>Report Item</span>
          </Link>
          <Link to="/admin" className={navLinkStyle('/admin')}>
            <ShieldAlert size={18} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
