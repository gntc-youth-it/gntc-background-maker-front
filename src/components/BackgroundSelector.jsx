import React, { useRef } from 'react';
import useAppStore from '../store/useAppStore';
import backgrounds from '../config/backgrounds.json';
import defaults from '../config/defaults.json';
import { Upload, Image as ImageIcon } from 'lucide-react';

const BackgroundSelector = () => {
  const selectBackground = useAppStore((state) => state.selectBackground);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      selectBackground({ url, type: 'custom' });
    }
  };

  return (
    <div className="step-container fade-in">
      <header className="step-header">
        <h1>배경 이미지를 선택해주세요</h1>
        <p> </p>
      </header>

      <div className="bg-grid">
        {backgrounds.map((bg) => (
          <button
            key={bg.id}
            className="bg-item"
            onClick={() => selectBackground({ url: bg.url, type: 'preset' })}
          >
            <img src={bg.thumbnail} alt={bg.alt} loading="lazy" />
          </button>
        ))}

        {defaults.featureFlags.enableCustomUpload && (
          <div className="bg-item upload-item" onClick={() => fileInputRef.current.click()}>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              hidden
              onChange={handleFileUpload}
            />
            <div className="upload-content">
              <Upload size={32} />
              <span>직접 업로드</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .step-container {
          padding: 2rem;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        .step-header h1 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }
        .step-header p {
          color: #64748b;
          margin-bottom: 2rem;
        }
        .bg-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 1.5rem;
        }
        .bg-item {
          aspect-ratio: 9/16;
          border-radius: 12px;
          overflow: hidden;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          background: #e2e8f0;
          position: relative;
        }
        .bg-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        .bg-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .upload-item {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px dashed #cbd5e1;
          background: transparent;
          color: #64748b;
        }
        .upload-item:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }
        .upload-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }
        
        .fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default BackgroundSelector;
