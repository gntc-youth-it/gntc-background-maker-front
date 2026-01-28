import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import useAppStore from '../../store/useAppStore';
import defaults from '../../config/defaults.json';
import getCroppedImg from '../../utils/cropUtils';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const CropEditor = () => {
  const {
    selectedBackground,
    cropData,
    updateCrop,
    setStep,
    setProcessedBackground
  } = useAppStore();

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState(defaults.cropPresets[0].aspect);
  const [rotation, setRotation] = useState(0);

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    updateCrop({ croppedAreaPixels });
  }, [updateCrop]);

  const handleNext = async () => {
    try {
      if (cropData.croppedAreaPixels) {
        const croppedImage = await getCroppedImg(
          selectedBackground.url,
          cropData.croppedAreaPixels,
          rotation
        );
        setProcessedBackground(croppedImage);
        setStep(3);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="crop-editor-container fade-in">
      <div className="crop-area">
        <Cropper
          image={selectedBackground?.url}
          crop={crop}
          zoom={zoom}
          rotation={rotation}
          aspect={aspect}
          onCropChange={setCrop}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
          onRotationChange={setRotation}
          showGrid={true}
        />
      </div>

      <div className="controls-panel">
        <div className="ratio-selector">
          {defaults.cropPresets.map((preset) => (
            <button
              key={preset.name}
              className={`ratio-btn ${Math.abs(aspect - preset.aspect) < 0.01 ? 'active' : ''}`}
              onClick={() => {
                setAspect(preset.aspect);
                updateCrop({ aspect: preset.aspect });
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="slider-group">
          <label>확대/축소</label>
          <input
            type="range"
            value={zoom}
            min={1}
            max={3}
            step={0.1}
            aria-labelledby="Zoom"
            onChange={(e) => setZoom(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="primary-btn" onClick={handleNext} style={{ width: '100%', justifyContent: 'center' }}>
            다음 <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .crop-editor-container {
          display: flex;
          flex-direction: column;
          height: 100vh;
          background: #0f172a;
        }
        .crop-area {
          flex: 1;
          position: relative;
          background: #000;
        }
        .controls-panel {
          background: #fff;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .ratio-selector {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .ratio-btn {
          padding: 0.5rem 1rem;
          border-radius: 999px;
          border: 1px solid #e2e8f0;
          background: #fff;
          font-size: 0.9rem;
          color: #64748b;
        }
        .ratio-btn.active {
          background: #3b82f6;
          color: #fff;
          border-color: #3b82f6;
        }
        .slider-group {
          display: flex;
          align-items: center;
          gap: 1rem;
          max-width: 400px;
          margin: 0 auto;
          width: 100%;
        }
        .slider-group label {
          white-space: nowrap;
          font-weight: 500;
          color: #475569;
        }
        .slider-group input {
          flex: 1;
          cursor: pointer;
        }
        .actions {
          display: flex;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid #f1f5f9;
        }
        .primary-btn, .secondary-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1rem;
          transition: 0.2s;
        }
        .primary-btn {
          background: #3b82f6;
          color: #fff;
          border: none;
        }
        .primary-btn:hover {
          background: #2563eb;
        }
        .secondary-btn {
          background: transparent;
          color: #64748b;
          border: 1px solid #cbd5e1;
        }
        .secondary-btn:hover {
          background: #f1f5f9;
          color: #334155;
        }
      `}</style>
    </div>
  );
};

export default CropEditor;
