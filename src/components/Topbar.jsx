import { Bell, Search } from 'lucide-react';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="page-title">Overview</div>
      
      <div className="user-profile">
        <button className="btn-secondary" style={{ padding: '8px', borderRadius: '50%' }}>
          <Search size={20} />
        </button>
        <button className="btn-secondary" style={{ padding: '8px', borderRadius: '50%' }}>
          <Bell size={20} />
        </button>
        <div className="avatar"></div>
      </div>
    </div>
  );
}
