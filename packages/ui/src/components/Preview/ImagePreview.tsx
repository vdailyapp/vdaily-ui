import React, { memo, useEffect, useRef, useState } from 'react';
import P5 from 'p5';
import { P5Canvas } from '../P5Canvas';

import { Modal } from '../Modal';
import { dataURLtoFile } from '../utils';

export type ImagePreviewProps = {
  isOpen: boolean;
  onClose: () => void;
  value: File;
  onSave: (file: File) => void;
};

const ImagePreview: React.FC<ImagePreviewProps> = ({ isOpen, onClose, value, onSave }) => {
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const [url, setUrl] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [thumbnail, setThumbnail] = useState<string | null>(null);

  // get width and height of image

  useEffect(() => {
    const source = new Blob([value], { type: value.type });
    const _url = URL.createObjectURL(source);
    setUrl(_url);
    const img = new Image();
    img.src = _url;
    img.onload = () => {
      setImageDimensions({ width: img.width, height: img.height });
    };
  }, [value]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onSave={() => {
        const canvas = document.querySelector('canvas'); // Select the canvas element

        console.log('canvas', canvas);
        if (canvas) {
          const dataURL = canvas.toDataURL('image/png', 1.0); // Convert the canvas to a data URL
          // resize to original size

          // Create a new File object with the same name as the original
          const newFile = dataURLtoFile(dataURL, value.name);
          // setThumbnail(dataURL);

          const reader = new FileReader();
          reader.onload = (e) => {
            setThumbnail(e.target.result as string);
          };
          reader.readAsDataURL(newFile);

          console.log('newFile', newFile ? newFile : 'no file');

          onSave?.(newFile);
          onClose();
        }
      }}
    >
      <div>
        <P5Canvas
          sketch={(width, height) => {
            return (p5: P5) => {
              let img: P5.Image;
              let startX = 0;
              let startY = 0;
              let endX = 0;
              let endY = 0;
              let isDrawing = false;
              const box = [];
              const currentBox = { x: 0, y: 0, w: 0, h: 0 };
              p5.preload = () => {
                img = p5.loadImage(url);
              };
              p5.setup = () => {
                canvasRef.current = p5.createCanvas(imageDimensions.width, imageDimensions.height);
                p5.background(222);
                p5.pixelDensity(1);
                // draw rectangle on top of image when pressed and custom size
              };

              p5.draw = () => {
                p5.image(img, 0, 0, imageDimensions.width, imageDimensions.height);

                if (isDrawing) {
                  p5.fill(0, 0, 255, 127);
                  p5.rect(startX, startY, p5.mouseX - startX, p5.mouseY - startY);
                }

                box.forEach((b) => {
                  p5.fill(0, 0, 255, 127);
                  p5.rect(b.x, b.y, b.w, b.h);
                });
              };
              p5.mousePressed = () => {
                isDrawing = true;
                startX = p5.mouseX;
                startY = p5.mouseY;
              };

              p5.mouseDragged = () => {
                endX = p5.mouseX;
                endY = p5.mouseY;
              };

              p5.mouseReleased = () => {
                isDrawing = false;
                endX = p5.mouseX;
                endY = p5.mouseY;
                const x = Math.min(startX, endX);
                const y = Math.min(startY, endY);
                const w = Math.abs(startX - endX);
                const h = Math.abs(startY - endY);

                box.push({ x, y, w, h });
              };

              return p5;
            };
          }}
        />
      </div>
    </Modal>
  );
};

export default memo(ImagePreview);
