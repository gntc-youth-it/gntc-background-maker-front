import React, { useEffect, useRef, useState } from 'react';
import useAppStore from '../../store/useAppStore';
import ControlPanel from './ControlPanel'; // To be created
import Moveable from 'react-moveable';

const CanvasEditor = () => {
    const {
        step,
        setStep,
        processedBackground,
        canvasConfig,
        updateCanvasElement,
        selectedElementId,
        setSelectedElement,
        cropData
    } = useAppStore();

    const containerRef = useRef(null);
    const [target, setTarget] = useState(null);

    useEffect(() => {
        if (!processedBackground && step === 3) {
            setStep(1); // Redirect if no background
        }
    }, [processedBackground, step, setStep]);

    useEffect(() => {
        if (selectedElementId) {
            const element = document.getElementById(selectedElementId);
            setTarget(element);
        } else {
            setTarget(null);
        }
    }, [selectedElementId]);

    const handleDrag = ({ target, left, top }) => {
        target.style.left = `${left}px`;
        target.style.top = `${top}px`;
    };

    const handleDragEnd = ({ target }) => {
        // Calculate % position based on container size
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const tRect = target.getBoundingClientRect();

            // Relative to container
            const relLeft = tRect.left - rect.left;
            const relTop = tRect.top - rect.top;

            const x = (relLeft / rect.width) * 100;
            const y = (relTop / rect.height) * 100;

            updateCanvasElement(target.id, { x, y });
        }
    };

    const layers = ['verse', 'logo', 'pledge']; // Order matters for Z-index

    if (!processedBackground) return null;

    return (
        <div className="canvas-page">
            <div className="canvas-wrapper">
                <div
                    ref={containerRef}
                    className="canvas-container"
                    style={{
                        position: 'relative',
                        display: 'flex', /* Shrink wrap the img */
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        backgroundColor: 'white',
                        aspectRatio: `${cropData.aspect}`,
                    }}
                    onClick={() => setSelectedElement(null)}
                >
                    {/* Background Image driving the size */}
                    <img
                        src={processedBackground}
                        alt="Background"
                        style={{
                            maxWidth: '100%',
                            // maxHeight: '100%', // Removed to allow scrolling
                            width: 'auto',
                            height: 'auto',
                            display: 'block',
                            pointerEvents: 'none', // Don't interfere with selection
                            userSelect: 'none',
                        }}
                    />

                    {/* Overlay Layers */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                        {layers.map(key => {
                            const config = canvasConfig[key];
                            if (!config) return null;

                            return (
                                <div
                                    key={key}
                                    id={key}
                                    className={`canvas-element ${selectedElementId === key ? 'selected' : ''}`}
                                    style={{
                                        position: 'absolute',
                                        left: `${config.x}%`,
                                        top: `${config.y}%`,
                                        width: config.width ? `${config.width}%` : 'auto',
                                        transform: 'translate(0, 0)', // Reset for Moveable
                                        fontSize: `${config.fontSize}px`,
                                        fontFamily: config.fontFamily,
                                        color: config.color,
                                        textAlign: config.align,
                                        zIndex: 10,
                                        cursor: 'move',
                                        userSelect: 'none',
                                        whiteSpace: 'pre-wrap', // Preserve line breaks
                                    }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedElement(key);
                                    }}
                                >
                                    {key === 'logo' ? (
                                        <img src={config.url} alt="Logo" style={{ width: '100%', height: 'auto', pointerEvents: 'none' }} />
                                    ) : (
                                        config.text
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <Moveable
                        target={target}
                        draggable={true}
                        throttleDrag={0}
                        onDrag={handleDrag}
                        onDragEnd={handleDragEnd}
                        keepRatio={true}
                        snappable={true}
                        bounds={containerRef.current}
                        visible={!!target}
                        hideDefaultLines={true}
                    />
                </div>
            </div>

            <ControlPanel />

            <style>{`
        .canvas-page {
          height: 100%;
          display: flex;
          flex-direction: column;
          background: #e2e8f0;
          min-height: 0; /* Allow shrinking */
        }
        .canvas-wrapper {
          flex: 1;
          display: flex;
          align-items: flex-start; /* Prevent default 'stretch' which forces height matching */
          justify-content: center;
          padding: 2rem;
          overflow-y: auto; /* Changed from hidden to auto */
          width: 100%; 
          height: 100%;
          min-height: 0; /* Allow shrinking */
        }
        .canvas-container {
          /* Constraints for responsiveness */
          max-width: 100%;
          /* max-height: 100%; Removed to prevent shrinking */
          /* Optional max-width for desktop sanity (applied to container constraint) */
          width: auto;
          height: auto;
          /* Ensure it doesn't overflow flex parent */
          flex-shrink: 0; /* Changed to 0 so it doesn't shrink */
          margin: auto; /* Center in the scrollable area */
        }
        
        /* Ensure img respects the container's constraints which respect the wrapper */
        .canvas-container img {
            max-width: 100%;
            height: auto; /* Changed from max-height: 100% */
            object-fit: contain;
            display: block; /* Remove inline spacing */
        }

        /* Desktop limit - add a wrapper or enforce on container? 
           Using max-width on container combined with max-width 100% needs to be cleaner.
           We can just set max-width on the container.
        */
        @media (min-width: 768px) {
            .canvas-container {
                max-width: 500px;
            }
        }

        .canvas-element {
            /* padding: 4px; Optional selection border padding */
        }
        .canvas-element.selected {
           outline: 2px solid #3b82f6; 
        }
      `}</style>
        </div>
    );
};

export default CanvasEditor;
