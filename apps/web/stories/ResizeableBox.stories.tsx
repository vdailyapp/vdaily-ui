import type { Meta, StoryObj } from '@storybook/nextjs';
import React from 'react';

import { ResizableBox } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof ResizableBox>;
type ComponentStory = StoryObj<typeof ResizableBox>;

const meta: ComponentMeta = {
  title: 'UI/ResizableBox',
  component: ResizableBox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A resizable container component that allows users to dynamically adjust its dimensions by dragging the resize handles on its edges and corners. The component provides 8 resize handles for comprehensive resizing capabilities.',
      },
    },
  },
};

export default meta;

export const Default: ComponentStory = {
  args: {},
  render: () => (
    <ResizableBox>
      <div
        style={{
          padding: '20px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100px',
          fontWeight: 'bold',
        }}
      >
        Drag the edges to resize me!
      </div>
    </ResizableBox>
  ),
};

export const WithContent: ComponentStory = {
  args: {},
  render: () => (
    <ResizableBox>
      <div
        style={{
          padding: '24px',
          background: '#f8f9fa',
          border: '2px dashed #dee2e6',
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          minHeight: '150px',
        }}
      >
        <h3 style={{ margin: 0, color: '#495057' }}>Resizable Content</h3>
        <p style={{ margin: 0, color: '#6c757d', textAlign: 'center' }}>
          This box can be resized from all sides.
          <br />
          Try dragging the corners for diagonal resizing!
        </p>
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              padding: '4px 8px',
              background: '#e9ecef',
              borderRadius: '4px',
              fontSize: '12px',
              color: '#495057',
            }}
          >
            Interactive
          </span>
          <span
            style={{
              padding: '4px 8px',
              background: '#d1ecf1',
              borderRadius: '4px',
              fontSize: '12px',
              color: '#0c5460',
            }}
          >
            Resizable
          </span>
        </div>
      </div>
    </ResizableBox>
  ),
};

export const WithImage: ComponentStory = {
  args: {},
  render: () => (
    <ResizableBox>
      <div
        style={{
          padding: '16px',
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '8px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          minHeight: '200px',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '120px',
            background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '18px',
          }}
        >
          📷 Image Placeholder
        </div>
        <p
          style={{
            margin: 0,
            color: '#6c757d',
            fontSize: '14px',
            textAlign: 'center',
          }}
        >
          Resize the container to see how the image adapts
        </p>
      </div>
    </ResizableBox>
  ),
};

export const WithConstraints: ComponentStory = {
  args: {},
  render: () => (
    <ResizableBox
      initialWidth={300}
      initialHeight={200}
      minWidth={150}
      minHeight={100}
      maxWidth={500}
      maxHeight={400}
    >
      <div
        style={{
          padding: '20px',
          background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
          color: '#333',
          borderRadius: '8px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          fontWeight: 'bold',
        }}
      >
        <div>Constrained Resizing</div>
        <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.8 }}>
          Min: 150×100, Max: 500×400
        </div>
      </div>
    </ResizableBox>
  ),
};

export const WithCallback: ComponentStory = {
  args: {},
  render: () => {
    const [currentSize, setCurrentSize] = React.useState({ width: 250, height: 180 });

    return (
      <div>
        <div
          style={{
            marginBottom: '16px',
            padding: '12px',
            background: '#f8f9fa',
            borderRadius: '4px',
            fontSize: '14px',
            color: '#495057',
          }}
        >
          Current size: {currentSize.width} × {currentSize.height}px
        </div>
        <ResizableBox
          initialWidth={250}
          initialHeight={180}
          minWidth={100}
          minHeight={80}
          onResize={setCurrentSize}
        >
          <div
            style={{
              padding: '16px',
              background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
              color: '#333',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              fontWeight: 'bold',
            }}
          >
            Resize with callback
          </div>
        </ResizableBox>
      </div>
    );
  },
};

export const SmallMinimal: ComponentStory = {
  args: {},
  render: () => (
    <ResizableBox initialWidth={120} initialHeight={80} minWidth={60} minHeight={40}>
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#28a745',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '12px',
          fontWeight: 'bold',
        }}
      >
        Small
      </div>
    </ResizableBox>
  ),
};
