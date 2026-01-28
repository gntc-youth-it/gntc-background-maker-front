import React from 'react';
import useAppStore from '../../store/useAppStore';
import fonts from '../../config/fonts.json';
import { AlignLeft, AlignCenter, AlignRight, Type, Download, Home } from 'lucide-react';
import { toPng } from 'html-to-image';

const ControlPanel = () => {
    const {
        selectedElementId,
        canvasConfig,
        updateCanvasElement,
        setStep,
        reset
    } = useAppStore();

    if (!selectedElementId) {
        // Show Global Actions when nothing selected - Just show a tip or nothing
        return (
            <div className="control-panel global-controls">
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', textAlign: 'center', width: '100%' }}>변경할 요소를 탭하여 편집하세요</p>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', textAlign: 'center', width: '100%' }}>저장하기 전 배경화면을 탭하여 다른 것이 남지 않도록 해주세요.</p>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', textAlign: 'center', width: '100%' }}>다운로드 버튼은 시간이 살짝 소요되오니 1회 터치 후 기다려 주세요.</p>
            </div>
        );
    }

    const config = canvasConfig[selectedElementId];

    // Handlers
    const update = (key, value) => {
        updateCanvasElement(selectedElementId, { [key]: value });
    };

    return (
        <div className="control-panel fade-up">
            <div className="panel-header">
                <h3>{selectedElementId === 'verse' ? '말씀 설정' : selectedElementId === 'pledge' ? '다짐 설정' : '로고 설정'}</h3>
            </div>

            <div className="panel-body">
                {/* Pledge Text Input */}
                {selectedElementId === 'pledge' && (
                    <div className="control-group full-width">
                        <textarea
                            value={config.text}
                            onChange={(e) => update('text', e.target.value)}
                            rows={2}
                            placeholder="나의 다짐을 입력하세요"
                        />
                    </div>
                )}

                {/* Font Family */}
                {config.fontFamily && (
                    <div className="control-group">
                        <label>폰트</label>
                        <select
                            value={fonts.find(f => f.family === config.fontFamily)?.name || ""}
                            onChange={(e) => {
                                const font = fonts.find(f => f.name === e.target.value);
                                if (font) update('fontFamily', font.family);
                            }}
                        >
                            {fonts.map(font => (
                                <option key={font.name} value={font.name}>{font.name}</option>
                            ))}
                        </select>
                        {/* Load fonts dynamically */}
                        {/* Load fonts dynamically */}
                        {fonts.map((font) => (
                            font.url ? <link key={font.name} rel="stylesheet" href={font.url} /> : null
                        ))}
                    </div>
                )}

                {/* Font Size */}
                {config.fontSize && (
                    <div className="control-group">
                        <label>크기</label>
                        <input
                            type="range"
                            min="4"
                            max="30"
                            value={config.fontSize}
                            onChange={(e) => update('fontSize', Number(e.target.value))}
                        />
                    </div>
                )}

                {/* Color */}
                {config.color && (
                    <div className="control-group">
                        <label>색상</label>
                        <input
                            type="color"
                            value={config.color}
                            onChange={(e) => update('color', e.target.value)}
                        />
                    </div>
                )}

                {/* Alignment */}
                {config.align && (
                    <div className="control-group">
                        <label>정렬</label>
                        <div className="btn-group">
                            <button className={config.align === 'left' ? 'active' : ''} onClick={() => update('align', 'left')}><AlignLeft size={16} /></button>
                            <button className={config.align === 'center' ? 'active' : ''} onClick={() => update('align', 'center')}><AlignCenter size={16} /></button>
                            <button className={config.align === 'right' ? 'active' : ''} onClick={() => update('align', 'right')}><AlignRight size={16} /></button>
                        </div>
                    </div>
                )}

                {selectedElementId === 'logo' && (
                    <div className="control-group">
                        <label>크기 (너비 %)</label>
                        <input
                            type="range"
                            min="4"
                            max="100"
                            value={config.width}
                            onChange={(e) => update('width', Number(e.target.value))}
                        />
                    </div>
                )}
            </div>

            <style>{`
                .control-panel {
                    background: #fff;
                    border-top: 1px solid #e2e8f0;
                    padding: 1.5rem;
                    box-shadow: 0 -4px 6px -1px rgba(0, 0, 0, 0.1);
                    z-index: 50;
                }
                .global-controls {
                    display: flex;
                    justify-content: center;
                    gap: 1rem;
                }
                .panel-btn {
                    padding: 0.75rem 1.5rem;
                    border-radius: 8px;
                    border: 1px solid #cbd5e1;
                    background: #fff;
                    color: #475569;
                    font-weight: 500;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .panel-btn.primary {
                    background: #3b82f6;
                    color: #fff;
                    border: none;
                }
                .panel-header h3 {
                    margin: 0 0 1rem 0;
                    font-size: 1rem;
                    color: #1e293b;
                }
                .panel-body {
                    display: flex;
                    gap: 1.5rem;
                    flex-wrap: wrap;
                }
                .control-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .control-group.full-width {
                    width: 100%;
                }
                .control-group label {
                    font-size: 0.8rem;
                    color: #64748b;
                }
                textarea {
                    width: 100%;
                    padding: 0.5rem;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    font-family: inherit;
                }
                select {
                    padding: 0.5rem;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                }
                .btn-group {
                    display: flex;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    overflow: hidden;
                }
                .btn-group button {
                    padding: 0.5rem;
                    border: none;
                    background: #fff;
                    border-right: 1px solid #cbd5e1;
                }
                .btn-group button:last-child {
                    border-right: none;
                }
                .btn-group button.active {
                    background: #f1f5f9;
                    color: #3b82f6;
                }
                
                .fade-up {
                    animation: slideUp 0.3s ease-out;
                }
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
             `}</style>
        </div>
    );
};

export default ControlPanel;
