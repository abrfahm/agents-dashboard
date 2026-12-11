import { useState } from 'react';
import AgentCard from './AgentCard';
import ChatWindow from './ChatWindow';
import { Plus } from 'lucide-react';

const MOCK_AGENTS = [
  {
    id: 1,
    name: 'ResearchBot Alpha',
    role: 'Data Gathering Specialist',
    status: 'active',
    uptime: '14h 22m',
    tasksDone: 142,
    memory: '1.2 GB',
    model: 'Gemini 3.1 Pro',
    avatar: null
  },
  {
    id: 2,
    name: 'CodeAssistant Beta',
    role: 'Frontend Developer',
    status: 'idle',
    uptime: '0h 0m',
    tasksDone: 89,
    memory: '450 MB',
    model: 'Gemini 3.1 Flash',
    avatar: null
  },
  {
    id: 3,
    name: 'OpsManager Gamma',
    role: 'System Administrator',
    status: 'active',
    uptime: '5d 12h',
    tasksDone: 1045,
    memory: '2.1 GB',
    model: 'Gemini 3.1 Pro',
    avatar: null
  },
  {
    id: 4,
    name: 'SecurityScanner',
    role: 'Vulnerability Analysis',
    status: 'error',
    uptime: '0h 0m',
    tasksDone: 34,
    memory: 'N/A',
    model: 'Gemini 3.1 Flash',
    avatar: null
  },
  {
    id: 5,
    name: 'Classroom Downloader',
    role: 'Data Gathering & Organization',
    status: 'idle',
    uptime: '0h 0m',
    tasksDone: 0,
    memory: '0 MB',
    model: 'Gemini 3.1 Pro',
    avatar: null
  },
  {
    id: 6,
    name: 'Visual Notes Creator',
    role: 'PDF Document Generation',
    status: 'idle',
    uptime: '0h 0m',
    tasksDone: 0,
    memory: '0 MB',
    model: 'Gemini 3.1 Pro',
    avatar: null
  }
];

export default function Dashboard() {
  const [agents, setAgents] = useState(MOCK_AGENTS);
  const [selectedAgentForChat, setSelectedAgentForChat] = useState(null);

  const handleUpdateAvatar = (id, avatarUrl) => {
    setAgents(agents.map(agent => 
      agent.id === id ? { ...agent, avatar: avatarUrl } : agent
    ));
    if (selectedAgentForChat && selectedAgentForChat.id === id) {
      setSelectedAgentForChat({ ...selectedAgentForChat, avatar: avatarUrl });
    }
  };

  return (
    <div className="dashboard-view" style={{ position: 'relative' }}>
      <div className="section-header">
        <div className="section-title">Active Agents</div>
        <button className="btn-primary">
          <Plus size={18} /> New Agent
        </button>
      </div>

      <div className="agents-grid">
        {agents.map(agent => (
          <AgentCard 
            key={agent.id} 
            agent={agent} 
            onUpdateAvatar={handleUpdateAvatar} 
            onClick={() => setSelectedAgentForChat(agent)}
          />
        ))}
      </div>

      {selectedAgentForChat && (
        <ChatWindow 
          agent={selectedAgentForChat} 
          onClose={() => setSelectedAgentForChat(null)} 
        />
      )}
    </div>
  );
}
