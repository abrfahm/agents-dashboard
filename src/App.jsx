import { useState } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <Topbar />
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'agents' && <div className="dashboard-view"><div className="section-title">All Agents</div></div>}
        {activeTab === 'settings' && <div className="dashboard-view"><div className="section-title">Settings</div></div>}
      </div>
    </div>
  );
}

export default App;
