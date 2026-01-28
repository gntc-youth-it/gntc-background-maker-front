import React from 'react';
import useAppStore from '../../store/useAppStore';
import { ArrowLeft, Download, Share2 } from 'lucide-react';
import { toPng } from 'html-to-image';

const Header = () => {
    const { step, setStep, cropData } = useAppStore();

    const handleBack = () => {
        if (step > 1) {
            if (window.confirm('편집 중인 내용이 사라질 수 있습니다. 정말 뒤로 가시겠습니까?')) {
                setStep(step - 1);
            }
        }
    };

    const handleDownload = async () => {
        const node = document.querySelector('.canvas-container');
        if (node) {
            try {
                // Dispatch event to notify canvas (optional cleanup)
                const dataUrl = await toPng(node, { pixelRatio: 2 }); // Higher quality
                const link = document.createElement('a');
                link.download = 'church-bg.png';
                link.href = dataUrl;
                link.click();
            } catch (err) {
                console.error(err);
                alert('이미지 저장에 실패했습니다.');
            }
        }
    };

    const handleShare = async () => {
        const node = document.querySelector('.canvas-container');
        if (node) {
            try {
                const dataUrl = await toPng(node, { pixelRatio: 2 });
                const blob = await (await fetch(dataUrl)).blob();
                const file = new File([blob], 'church-bg.png', { type: 'image/png' });

                if (navigator.share) {
                    await navigator.share({
                        title: '나의 다짐 배경화면',
                        text: '함꼐 나누기',
                        files: [file]
                    });
                } else {
                    alert('공유하기 기능을 지원하지 않는 브라우저입니다.');
                }
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <header className="app-header">
            <div className="header-left">
                {step > 1 && (
                    <button className="icon-btn" onClick={handleBack}>
                        <ArrowLeft size={24} />
                    </button>
                )}
            </div>

            <div className="header-title">
                새 힘을 얻어라 <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>나의 다짐과 목표 배경화면 만들기</span>
            </div>

            <div className="header-right">
                {step === 3 && (
                    <>
                        <button className="icon-btn" onClick={handleShare}>
                            <Share2 size={24} />
                        </button>
                        <button className="icon-btn" onClick={handleDownload} style={{ marginLeft: '0.5rem' }}>
                            <Download size={24} />
                        </button>
                    </>
                )}
            </div>

            <style>{`
        .app-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 60px;
          padding: 0 1rem;
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .header-title {
          font-weight: 700;
          font-size: 1.1rem;
          color: #1e293b;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .icon-btn {
          background: transparent;
          border: none;
          padding: 8px;
          border-radius: 50%;
          color: #334155;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .icon-btn:hover {
          background: #f1f5f9;
          color: #0f172a;
        }
        .header-left, .header-right {
          display: flex;
          align-items: center;
          width: 80px; /* Balance spacing */
        }
        .header-right {
            justify-content: flex-end;
        }
      `}</style>
        </header>
    );
};

export default Header;
