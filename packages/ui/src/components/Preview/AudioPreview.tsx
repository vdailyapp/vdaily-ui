import React from 'react';
import dynamic from 'next/dynamic';
import P5 from 'p5';



const P5Canvas = dynamic(() => import('@/components/ui/P5Canvas'), { ssr: false });

export type AudioPreviewProps = {
  value: ArrayBuffer;
  onChange?: (file: ArrayBuffer) => void;
  type?: string;
};

const AudioPreview: React.FC<AudioPreviewProps> = ({ value, onChange, type }) => {
  const source = new Blob([value], { type: type });
  const url = URL.createObjectURL(source);

  return (
    <div className="h-[500px] w-[500px]">
      <P5Canvas
        sketch={(width, height) => {
          return (p5: any) => {
            let sound;
            let fft;
            p5.preload = () => {
              // sound = p5.loadSound(url);
              //  sound = new p5.SoundFile();
              //  sound.setBuffer([decodedBuffer]);
            };
            p5.setup = () => {
              p5.createCanvas(width, height);
              p5.background(222);
            };
          };
        }}
      />
      <audio controls className="min-w-80">
        <source src={url} type={type} />
        Your browser does not support the audio tag.
      </audio>
    </div>
  );
};

export default AudioPreview;
