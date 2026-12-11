import { useState } from 'react';
import { Camera, Play, Square, Activity, MoreVertical } from 'lucide-react';
import UploadModal from './UploadModal';

export default function AgentCard({ agent, onUpdateAvatar, onClick }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState(agent.status);

  const toggleStatus = (e) => {
    e.stopPropagation();
    setStatus(status === 'active' ? 'idle' : 'active');
  };

  const handleAvatarClick = (e) => {
    e.stopPropagation();
    setIsModalOpen(true);
  };

  const stopProp = (e) => e.stopPropagation();

  return (
    <>
      <div className="agent-card" onClick={onClick} style={{ cursor: 'pointer' }}>
        <div className="agent-header">
          <div className="agent-info">
            <div className="agent-avatar-wrapper" onClick={handleAvatarClick}>
              {agent.avatar ? (
                <img src={agent.avatar} alt={agent.name} className="agent-avatar" />
              ) : (
                <Activity size={24} />
              )}
              <div className="upload-overlay">
                <Camera size={20} />
              </div>
            </div>
            <div>
              <div className="agent-name">{agent.name}</div>
              <div className="agent-role">{agent.role}</div>
            </div>
          </div>
          <button className="btn-secondary" style={{padding: '8px', border: 'none'}} onClick={stopProp}>
            <MoreVertical size={20} />
          </button>
        </div>

        <div style={{marginBottom: '24px'}}>
          <span className={`status-badge ${status}`}>
            <span className="indicator"></span>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>

        <div className="agent-stats">
          <div className="stat-item">
            <span className="stat-label">Uptime</span>
            <span className="stat-value">{agent.uptime}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Tasks Done</span>
            <span className="stat-value">{agent.tasksDone}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Memory</span>
            <span className="stat-value">{agent.memory}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Model</span>
            <span className="stat-value">{agent.model}</span>
          </div>
        </div>

        <div className="agent-actions">
          {status === 'active' ? (
            <button className="btn-secondary" onClick={toggleStatus}>
              <Square size={16} fill="currentColor" /> Stop
            </button>
          ) : (
            <button className="btn-primary" onClick={toggleStatus}>
              <Play size={16} fill="currentColor" /> Start
            </button>
          )}
          <button className="btn-secondary" onClick={stopProp}>View Logs</button>
        </div>
      </div>

      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        agentName={agent.name}
        onUpload={(url) => onUpdateAvatar(agent.id, url)}
      />
    </>
  );
}
