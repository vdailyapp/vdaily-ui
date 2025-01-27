import React, { PropsWithChildren, useRef, useState } from 'react';

export type ResizableBoxProps = PropsWithChildren;

const ResizableBox: React.FC<ResizableBoxProps> = ({ children }) => {
  const [dimensions, setDimensions] = useState({ width: 200, height: 200 });
  const boxRef = useRef(null);

  const handleMouseDown = (e, direction) => {
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = dimensions.width;
    const startHeight = dimensions.height;

    const handleMouseMove = (e) => {
      if (direction.includes('e')) {
        const newWidth = startWidth + e.clientX - startX;
        setDimensions((prev) => ({ ...prev, width: newWidth }));
      }
      if (direction.includes('s')) {
        const newHeight = startHeight + e.clientY - startY;
        setDimensions((prev) => ({ ...prev, height: newHeight }));
      }
      if (direction.includes('w')) {
        const newWidth = startWidth - (e.clientX - startX);
        setDimensions((prev) => ({ ...prev, width: newWidth }));
      }
      if (direction.includes('n')) {
        const newHeight = startHeight - (e.clientY - startY);
        setDimensions((prev) => ({ ...prev, height: newHeight }));
      }
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      ref={boxRef}
      style={{
        position: 'relative',
        width: dimensions.width,
        height: dimensions.height,
        // border: '1px solid black',
        // padding: '10px',
        boxSizing: 'border-box',
        // background: 'lightgrey',
      }}
    >
      <div className="w-full h-full">{children}</div>
      <div
        onMouseDown={(e) => handleMouseDown(e, 'e')}
        style={{
          width: '10px',
          height: '100%',
          background: 'transparent',
          position: 'absolute',
          right: '0',
          top: '0',
          cursor: 'e-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 's')}
        style={{
          width: '100%',
          height: '10px',
          background: 'transparent',
          position: 'absolute',
          bottom: '0',
          left: '0',
          cursor: 's-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 'w')}
        style={{
          width: '10px',
          height: '100%',
          background: 'transparent',
          position: 'absolute',
          left: '0',
          top: '0',
          cursor: 'w-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 'n')}
        style={{
          width: '100%',
          height: '10px',
          background: 'transparent',
          position: 'absolute',
          top: '0',
          left: '0',
          cursor: 'n-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 'se')}
        style={{
          width: '10px',
          height: '10px',
          background: 'transparent',
          position: 'absolute',
          right: '0',
          bottom: '0',
          cursor: 'se-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 'sw')}
        style={{
          width: '10px',
          height: '10px',
          background: 'transparent',
          position: 'absolute',
          left: '0',
          bottom: '0',
          cursor: 'sw-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 'ne')}
        style={{
          width: '10px',
          height: '10px',
          background: 'transparent',
          position: 'absolute',
          right: '0',
          top: '0',
          cursor: 'ne-resize',
        }}
      />
      <div
        onMouseDown={(e) => handleMouseDown(e, 'nw')}
        style={{
          width: '10px',
          height: '10px',
          background: 'transparent',
          position: 'absolute',
          left: '0',
          top: '0',
          cursor: 'nw-resize',
        }}
      />
    </div>
  );
};

export { ResizableBox };
