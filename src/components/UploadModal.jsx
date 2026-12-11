import { useState } from 'react';
import { Upload, X } from 'lucide-react';

export default function UploadModal({ isOpen, onClose, onUpload, agentName }) {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleConfirm = () => {
    if (preview) {
      onUpload(preview);
    }
    setPreview(null);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Upload Avatar</div>
          <button onClick={onClose}><X size={24} /></button>
        </div>
        
        <p style={{marginBottom: '20px', color: 'var(--text-secondary)'}}>
          Update photo for <strong>{agentName}</strong>
        </p>

        {preview ? (
          <div>
            <img src={preview} alt="Preview" className="upload-preview" />
            <div style={{display: 'flex', gap: '12px'}}>
              <button className="btn-secondary" onClick={() => setPreview(null)}>Clear</button>
              <button className="btn-primary" style={{flex: 1, justifyContent: 'center'}} onClick={handleConfirm}>Save Photo</button>
            </div>
          </div>
        ) : (
          <label 
            className={`upload-area ${isDragging ? 'drag-active' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <input 
              type="file" 
              className="upload-input" 
              accept="image/*"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <Upload size={32} className="upload-icon" />
            <div className="upload-text">Click to upload or drag and drop</div>
            <div style={{fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px'}}>SVG, PNG, JPG or GIF (max. 2MB)</div>
          </label>
        )}
      </div>
    </div>
  );
}
