import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { Scene3D } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Scene3D.Canvas>;
type ComponentStory = StoryObj<typeof Scene3D.Canvas>;

const meta: ComponentMeta = {
  title: 'UI/Scene3D',
  component: Scene3D.Canvas,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

// Basic 3D scene with a single box
export const Default: ComponentStory = {
  args: {
    height: '500px',
    width: '100%',
    children: <Scene3D.Box position={[0, 0, 0]} color="#ff0000" animate />,
  },
};

// Simple rotating box
export const RotatingBox: ComponentStory = {
  render: () => (
    <div className="p-4">
      <h3 className="mb-4 text-xl font-bold">Rotating Box</h3>
      <p className="mb-4 text-gray-600">
        A simple 3D box that rotates continuously. Click and drag to move the camera.
      </p>
      <Scene3D.Canvas height="500px" backgroundColor="#1a1a2e">
        <Scene3D.Box position={[0, 0, 0]} color="#3B82F6" size={[2, 2, 2]} animate animationSpeed={0.02} />
      </Scene3D.Canvas>
    </div>
  ),
};

// Multiple objects with different colors
export const MultipleObjects: ComponentStory = {
  render: () => (
    <div className="p-4">
      <h3 className="mb-4 text-xl font-bold">Multiple 3D Objects</h3>
      <p className="mb-4 text-gray-600">
        Different shapes and colors arranged in a scene. All objects are interactive.
      </p>
      <Scene3D.Canvas height="600px" cameraPosition={[0, 0, 10]} backgroundColor="#0f0f23">
        <Scene3D.Box position={[-3, 0, 0]} color="#EF4444" size={[1.5, 1.5, 1.5]} animate animationSpeed={0.01} />
        <Scene3D.Box position={[0, 0, 0]} color="#3B82F6" size={[1, 1, 1]} />
        <Scene3D.Sphere position={[3, 0, 0]} color="#10B981" radius={0.8} animate animationSpeed={0.015} />
        <Scene3D.Light type="point" position={[5, 5, 5]} intensity={1.5} />
      </Scene3D.Canvas>
    </div>
  ),
};

// Interactive scene with click events
export const Interactive: ComponentStory = {
  render: () => {
    const [clickedObject, setClickedObject] = useState<string | null>(null);
    const [hoverObject, setHoverObject] = useState<string | null>(null);

    return (
      <div className="p-4">
        <h3 className="mb-4 text-xl font-bold">Interactive Scene</h3>
        <p className="mb-4 text-gray-600">
          Click on objects to select them. Hover to see effects.
        </p>
        
        <Scene3D.Canvas height="600px" cameraPosition={[0, 0, 8]} backgroundColor="#1a1a2e">
          <Scene3D.Box
            position={[-2.5, 0, 0]}
            size={[1.5, 1.5, 1.5]}
            color="#EF4444"
            animate
            onClick={() => setClickedObject('Red Box')}
            onPointerOver={() => setHoverObject('Red Box')}
            onPointerOut={() => setHoverObject(null)}
          />
          <Scene3D.Box
            position={[0, 0, 0]}
            color="#3B82F6"
            onClick={() => setClickedObject('Blue Box')}
            onPointerOver={() => setHoverObject('Blue Box')}
            onPointerOut={() => setHoverObject(null)}
          />
          <Scene3D.Sphere
            position={[2.5, 0, 0]}
            radius={0.8}
            color="#10B981"
            animate
            animationSpeed={0.015}
            onClick={() => setClickedObject('Green Sphere')}
            onPointerOver={() => setHoverObject('Green Sphere')}
            onPointerOut={() => setHoverObject(null)}
          />
          <Scene3D.Light type="point" position={[5, 5, 5]} intensity={1.5} />
        </Scene3D.Canvas>

        <div className="mt-4 space-y-2">
          {hoverObject && (
            <div className="rounded bg-blue-100 p-3 text-blue-800">
              <strong>Hovering:</strong> {hoverObject}
            </div>
          )}
          {clickedObject && (
            <div className="rounded bg-green-100 p-3 text-green-800">
              <strong>Last Clicked:</strong> {clickedObject}
            </div>
          )}
        </div>
      </div>
    );
  },
};

// Custom lighting setup
export const CustomLighting: ComponentStory = {
  render: () => (
    <div className="p-4">
      <h3 className="mb-4 text-xl font-bold">Custom Lighting</h3>
      <p className="mb-4 text-gray-600">
        Multiple light sources with different colors creating dynamic lighting effects.
      </p>
      <Scene3D.Canvas height="600px" backgroundColor="#000000">
        <Scene3D.Light type="ambient" intensity={0.2} />
        <Scene3D.Light type="directional" position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <Scene3D.Light type="point" position={[-5, 5, 5]} intensity={0.8} color="#ff0000" />
        <Scene3D.Light type="point" position={[5, -5, 5]} intensity={0.8} color="#0000ff" />
        
        <Scene3D.Sphere position={[0, 0, 0]} radius={1.5} color="#ffffff" />
      </Scene3D.Canvas>
    </div>
  ),
};

// Animated spheres orbiting
export const AnimatedOrbit: ComponentStory = {
  render: () => (
    <div className="p-4">
      <h3 className="mb-4 text-xl font-bold">Animated Objects</h3>
      <p className="mb-4 text-gray-600">
        Multiple rotating objects with different animation speeds.
      </p>
      <Scene3D.Canvas height="600px" cameraPosition={[0, 0, 12]} backgroundColor="#0a0a1a">
        {/* Center sphere */}
        <Scene3D.Sphere position={[0, 0, 0]} radius={1} color="#F59E0B" />
        
        {/* Orbiting objects */}
        <Scene3D.Box
          position={[-3, 0, 0]}
          size={[0.8, 0.8, 0.8]}
          color="#EF4444"
          animate
          animationSpeed={0.02}
        />
        <Scene3D.Sphere
          position={[3, 0, 0]}
          radius={0.6}
          color="#10B981"
          animate
          animationSpeed={0.015}
        />
        <Scene3D.Box
          position={[0, 3, 0]}
          size={[0.7, 0.7, 0.7]}
          color="#3B82F6"
          animate
          animationSpeed={0.025}
        />
        <Scene3D.Sphere
          position={[0, -3, 0]}
          radius={0.5}
          color="#8B5CF6"
          animate
          animationSpeed={0.01}
        />
        
        <Scene3D.Light type="point" position={[0, 0, 8]} intensity={2} />
      </Scene3D.Canvas>
    </div>
  ),
};

// Different sizes demonstration
export const DifferentSizes: ComponentStory = {
  render: () => (
    <div className="p-4">
      <h3 className="mb-4 text-xl font-bold">Different Sizes</h3>
      <p className="mb-4 text-gray-600">
        Objects of varying sizes to demonstrate scale.
      </p>
      <Scene3D.Canvas height="600px" cameraPosition={[0, 0, 10]}>
        <Scene3D.Box position={[-4, 0, 0]} size={[0.5, 0.5, 0.5]} color="#EF4444" />
        <Scene3D.Box position={[-2, 0, 0]} size={[1, 1, 1]} color="#F59E0B" />
        <Scene3D.Box position={[0, 0, 0]} size={[1.5, 1.5, 1.5]} color="#10B981" />
        <Scene3D.Box position={[2, 0, 0]} size={[2, 2, 2]} color="#3B82F6" />
        <Scene3D.Box position={[4.5, 0, 0]} size={[2.5, 2.5, 2.5]} color="#8B5CF6" />
      </Scene3D.Canvas>
    </div>
  ),
};

// Spheres showcase
export const SpheresShowcase: ComponentStory = {
  render: () => (
    <div className="p-4">
      <h3 className="mb-4 text-xl font-bold">Spheres Showcase</h3>
      <p className="mb-4 text-gray-600">
        Different spheres with various colors and sizes.
      </p>
      <Scene3D.Canvas height="600px" cameraPosition={[0, 0, 8]} backgroundColor="#1a1a2e">
        <Scene3D.Sphere position={[-3, 1, 0]} radius={0.5} color="#EF4444" animate />
        <Scene3D.Sphere position={[-1.5, 1, 0]} radius={0.6} color="#F59E0B" animate animationSpeed={0.015} />
        <Scene3D.Sphere position={[0, 1, 0]} radius={0.7} color="#10B981" animate animationSpeed={0.012} />
        <Scene3D.Sphere position={[1.5, 1, 0]} radius={0.8} color="#3B82F6" animate animationSpeed={0.018} />
        <Scene3D.Sphere position={[3, 1, 0]} radius={0.9} color="#8B5CF6" animate animationSpeed={0.008} />
        
        <Scene3D.Sphere position={[-2.25, -1, 0]} radius={0.55} color="#EC4899" />
        <Scene3D.Sphere position={[0, -1, 0]} radius={0.65} color="#06B6D4" />
        <Scene3D.Sphere position={[2.25, -1, 0]} radius={0.75} color="#84CC16" />
        
        <Scene3D.Light type="point" position={[0, 5, 5]} intensity={2} />
      </Scene3D.Canvas>
    </div>
  ),
};

// Simple scene for testing
export const SimpleScene: ComponentStory = {
  render: () => (
    <Scene3D.Canvas height="400px">
      <Scene3D.Box position={[0, 0, 0]} color="#ff6b6b" animate />
    </Scene3D.Canvas>
  ),
};

// Without orbit controls
export const NoControls: ComponentStory = {
  args: {
    height: '500px',
    controls: false,
    children: (
      <>
        <Scene3D.Box position={[0, 0, 0]} color="#3B82F6" animate />
      </>
    ),
  },
};

// Dark background theme
export const DarkTheme: ComponentStory = {
  render: () => (
    <div className="p-4 bg-gray-900">
      <h3 className="mb-4 text-xl font-bold text-white">Dark Theme</h3>
      <p className="mb-4 text-gray-400">
        3D scene with dark background and neon colors.
      </p>
      <Scene3D.Canvas height="600px" backgroundColor="#000000">
        <Scene3D.Box position={[-2, 1, 0]} color="#00ffff" size={[1, 1, 1]} animate />
        <Scene3D.Sphere position={[0, 0, 0]} radius={0.8} color="#ff00ff" animate animationSpeed={0.015} />
        <Scene3D.Box position={[2, -1, 0]} color="#ffff00" size={[1, 1, 1]} animate animationSpeed={0.008} />
        
        <Scene3D.Light type="ambient" intensity={0.3} color="#ffffff" />
        <Scene3D.Light type="point" position={[5, 5, 5]} intensity={1.5} color="#00ffff" />
        <Scene3D.Light type="point" position={[-5, -5, 5]} intensity={1} color="#ff00ff" />
      </Scene3D.Canvas>
    </div>
  ),
};

// Light theme
export const LightTheme: ComponentStory = {
  render: () => (
    <div className="p-4 bg-gray-50">
      <h3 className="mb-4 text-xl font-bold">Light Theme</h3>
      <p className="mb-4 text-gray-600">
        3D scene with light background.
      </p>
      <Scene3D.Canvas height="600px" backgroundColor="#f8f9fa">
        <Scene3D.Box position={[-2, 0, 0]} color="#EF4444" size={[1.2, 1.2, 1.2]} />
        <Scene3D.Sphere position={[0, 0, 0]} radius={1} color="#3B82F6" />
        <Scene3D.Box position={[2, 0, 0]} color="#10B981" size={[1.2, 1.2, 1.2]} />
        
        <Scene3D.Light type="ambient" intensity={0.8} />
        <Scene3D.Light type="directional" position={[10, 10, 5]} intensity={0.8} />
      </Scene3D.Canvas>
    </div>
  ),
};

// Game-like scene
export const GameScene: ComponentStory = {
  render: () => {
    const [score, setScore] = useState(0);

    return (
      <div className="p-4">
        <h3 className="mb-4 text-xl font-bold">Interactive Game Scene</h3>
        <p className="mb-4 text-gray-600">
          Click on the objects to increase your score!
        </p>
        <div className="mb-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white">
          <div className="text-2xl font-bold">Score: {score}</div>
          <div className="text-sm">Click on any object to score points</div>
        </div>
        
        <Scene3D.Canvas height="600px" cameraPosition={[0, 0, 10]} backgroundColor="#1a1a2e">
          <Scene3D.Box
            position={[-3, 2, 0]}
            color="#EF4444"
            size={[1, 1, 1]}
            animate
            onClick={() => setScore(score + 10)}
          />
          <Scene3D.Sphere
            position={[0, 2, 0]}
            radius={0.8}
            color="#F59E0B"
            animate
            animationSpeed={0.015}
            onClick={() => setScore(score + 15)}
          />
          <Scene3D.Box
            position={[3, 2, 0]}
            color="#10B981"
            size={[1, 1, 1]}
            animate
            animationSpeed={0.012}
            onClick={() => setScore(score + 20)}
          />
          
          <Scene3D.Sphere
            position={[-2, -1, 0]}
            radius={0.6}
            color="#3B82F6"
            onClick={() => setScore(score + 25)}
          />
          <Scene3D.Box
            position={[2, -1, 0]}
            color="#8B5CF6"
            size={[1.2, 1.2, 1.2]}
            onClick={() => setScore(score + 30)}
          />
          
          <Scene3D.Light type="point" position={[0, 5, 5]} intensity={2} />
          <Scene3D.Light type="point" position={[5, -5, 5]} intensity={1} color="#ff00ff" />
        </Scene3D.Canvas>
      </div>
    );
  },
};

// Minimal example for documentation
export const Minimal: ComponentStory = {
  render: () => (
    <Scene3D.Canvas height="400px">
      <Scene3D.Box position={[0, 0, 0]} color="#3B82F6" />
    </Scene3D.Canvas>
  ),
};
