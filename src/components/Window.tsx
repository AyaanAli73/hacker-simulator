import React, { useState, useRef, useEffect } from 'react';
import { Minus, Square, X } from 'lucide-react';
import { useWindowManager } from '../context/WindowManager';
import { ScrambledText } from './ScrambledText';
const anime = (window as any).anime;

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  initialWidth?: number;
  initialHeight?: number;
}

export const Window: React.FC<WindowProps> = ({ id, title, children, initialWidth = 600, initialHeight = 400 }) => {
  const { windows, closeWindow, minimizeWindow, maximizeWindow, focusWindow } = useWindowManager();
  const windowState = windows.find((w) => w.id === id);
  const windowRef = useRef<HTMLDivElement>(null);
  
  const [position, setPosition] = useState({ x: 50 + Math.random() * 50, y: 50 + Math.random() * 50 });
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  
  const dragRef = useRef<{ startX: number; startY: number; initX: number; initY: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; initW: number; initH: number } | null>(null);

  useEffect(() => {
    if (windowRef.current) {
      try {
        if (typeof anime === 'function') {
          anime({
            targets: windowRef.current,
            scaleY: [0.01, 1],
            scaleX: [0.5, 1],
            opacity: [0, 1],
            duration: 400,
            easing: 'easeOutElastic(1, 1)'
          });
        }
      } catch (e) {
        console.error("Window anime error:", e);
      }
    }
  }, []); // Run ONLY on initial mount

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && dragRef.current && !windowState?.isMaximized) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        setPosition({
          x: dragRef.current.initX + dx,
          y: Math.max(0, dragRef.current.initY + dy), // prevent dragging above screen
        });
      } else if (isResizing && resizeRef.current && !windowState?.isMaximized) {
        const dx = e.clientX - resizeRef.current.startX;
        const dy = e.clientY - resizeRef.current.startY;
        setSize({
          width: Math.max(250, resizeRef.current.initW + dx),
          height: Math.max(150, resizeRef.current.initH + dy),
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      dragRef.current = null;
      resizeRef.current = null;
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, windowState?.isMaximized]);

  if (!windowState || windowState.isMinimized) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    if (windowState.isMaximized) return;
    setIsDragging(true);
    focusWindow(id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initX: position.x,
      initY: position.y,
    };
  };

  const handleResizeDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (windowState.isMaximized) return;
    setIsResizing(true);
    focusWindow(id);
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initW: size.width,
      initH: size.height,
    };
  };

  const isActive = windowState?.zIndex === Math.max(...windows.map(w => w.zIndex));

  const style: React.CSSProperties = windowState.isMaximized
    ? {
        top: 0,
        left: 0,
        width: '100%',
        height: 'calc(100% - 48px)',
        zIndex: windowState.zIndex,
      }
    : {
        top: `${position.y}px`,
        left: `${position.x}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: windowState.zIndex,
      };

  return (
    <div 
      ref={windowRef}
      className={`os-window ${windowState.isMaximized ? 'maximized' : ''} ${isDragging || isResizing ? 'interacting' : ''} ${isActive ? 'focused' : ''}`} 
      style={style} 
      onMouseDown={() => focusWindow(id)}
    >
      <div 
        className="os-window-header" 
        onMouseDown={handleMouseDown}
        onDoubleClick={() => maximizeWindow(id)}
      >
        <div className="os-window-title">
          <span style={{ marginRight: '6px', color: '#06b6d4' }}>&gt;_</span>
          <ScrambledText text={title} delay={200} duration={800} />
        </div>
        <div className="os-window-controls">
          <button onClick={() => minimizeWindow(id)}><Minus size={14} /></button>
          <button onClick={() => maximizeWindow(id)}><Square size={12} /></button>
          <button className="close-btn" onClick={(e) => { e.stopPropagation(); closeWindow(id); }}><X size={14} /></button>
        </div>
      </div>
      <div className="os-window-content">
        {children}
      </div>
      
      {!windowState.isMaximized && (
        <div 
          className="os-window-resize-handle" 
          onMouseDown={handleResizeDown}
        />
      )}
    </div>
  );
};
