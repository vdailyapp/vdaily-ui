import React, { useEffect, useRef } from 'react';
import P5 from 'p5';

export type P5CanvasProps = {
  setup?: (p5: P5) => void;
  onDraw?: (p5: P5) => void;
  sketch: (width?: number, height?: number) => (p5: P5) => void;
  isResizeable?: boolean;
};

export const P5Canvas = ({ setup, onDraw, sketch, isResizeable }: P5CanvasProps) => {
  const sketchRef = useRef<HTMLDivElement>(null);
  function getContainerSize() {
    if (!sketchRef.current) return { height: 0, width: 0 };
    return {
      height: sketchRef.current.clientHeight,
      width: sketchRef.current.clientWidth,
    };
  }

  useEffect(() => {
    if (!sketchRef.current) return;
    // get element height
    const { height, width } = getContainerSize();

    // const sketch = (p5: P5) => {
    //   let engine: Matter.Engine;
    //   let world: Matter.World;
    //   const Engine = Matter.Engine,
    //     World = Matter.World,
    //     Bodies = Matter.Bodies;

    //   const boxes: Box[] = [];

    //   p5.setup = () => {
    //     p5.createCanvas(width, height);
    //     p5.background(222);
    //     engine = Engine.create();
    //     world = engine.world;

    //     console.log('setup', engine, world);

    //     // Add gravity to the Matter.js engine
    //     engine.gravity.y = 1; // Adjust the gravity value as needed

    //     setup?.(p5);
    //   };

    //   p5.draw = () => {
    //     Engine.update(engine);
    //     p5.background(222);
    //     if (p5.mouseIsPressed) {
    //       // p5.rect(p5.mouseX, p5.mouseY, 10, 10);
    //       // const body = Bodies.rectangle(p5.mouseX, p5.mouseY, 10, 10);
    //     }

    //     boxes.forEach((box) => {
    //       box.draw();
    //     });
    //     // add ground
    //     const ground = Bodies.rectangle(width / 2, height - 50, width, 100, {
    //       isStatic: true,
    //     });
    //     World.add(world, ground);

    //     // onDraw?.(p5);
    //   };

    //   p5.mouseClicked = () => {
    //     console.log('mouse clicked');
    //     const box = new Box(p5, world, p5.mouseX, p5.mouseY, 100, 100);
    //     boxes.push(box);
    //   };
    // };

    const p5Instance = new P5(sketch(width, height), sketchRef.current);
    // p5Instance.windowResized = () => {
    //   const { height, width } = getContainerSize();
    //   p5Instance.resizeCanvas(width, height);
    // };

    return () => {
      p5Instance.remove();
    };
  }, [sketchRef.current, onDraw]);

  return <div ref={sketchRef} style={{ width: '100%', height: '100%' }} />;
};
