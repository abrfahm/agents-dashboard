import { useState } from 'react';
import { X, Paperclip, Mic, Send, Activity, Settings2 } from 'lucide-react';

export default function ChatWindow({ agent, onClose }) {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'agent', text: `Hello! I am ${agent.name}. How can I help you today?` }
  ]);
  const [inputValue, setInputValue] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    const userMessage = inputValue;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userMessage }]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8100/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          agent_name: agent.name,
          message: userMessage
        })
      });
      
      const data = await response.json();
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'agent', 
        text: data.reply || 'No response.'
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'agent', 
        text: 'Error connecting to the agent backend.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div className="chat-backdrop" onClick={onClose} />
      
      {/* Slide-in Panel */}
      <div className="chat-window">
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar-wrapper">
              {agent.avatar ? (
                <img src={agent.avatar} alt={agent.name} className="chat-avatar" />
              ) : (
                <Activity size={20} />
              )}
              <div className={`status-indicator ${agent.status === 'active' ? 'active' : 'idle'}`}></div>
            </div>
            <div>
              <div className="chat-agent-name">{agent.name}</div>
              <div className="chat-agent-role">{agent.role}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="icon-btn" title="Settings"><Settings2 size={20} /></button>
            <button className="icon-btn" onClick={onClose} title="Close"><X size={20} /></button>
          </div>
        </div>

        {/* Message History */}
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`chat-bubble-wrapper ${msg.sender}`}>
              <div className={`chat-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="chat-input-area">
          <div className="chat-input-container">
            <button className="icon-btn input-action"><Paperclip size={20} /></button>
            <textarea
              className="chat-textarea"
              placeholder="Give a command..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              rows={1}
            />
            <button className="icon-btn input-action"><Mic size={20} /></button>
            <button 
              className="icon-btn send-btn" 
              onClick={handleSend}
              disabled={!inputValue.trim()}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
