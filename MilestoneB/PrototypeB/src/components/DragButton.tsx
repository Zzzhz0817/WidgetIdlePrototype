import { useState, useEffect, useRef } from 'react';
import './TopButtons.css';

export default function DragButton() {
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    
    // 获取当前窗口位置
    window.electronAPI.startDrag(e.screenX, e.screenY);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      
      // 发送新位置到 Electron
      window.electronAPI.moveDrag(e.screenX, e.screenY);
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        setIsDragging(false);
        isDraggingRef.current = false;
        window.electronAPI.endDrag();
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <button 
      className={`top-button neomorph-button ${isDragging ? 'active' : ''}`}
      onMouseDown={handleMouseDown}
      title="Drag Window"
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      ⬍
    </button>
  );
}

