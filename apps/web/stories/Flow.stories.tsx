import type { Meta, StoryObj } from '@storybook/nextjs';
import { Flow, FlowNode, FlowEdge } from '@vdailyapp/ui';
import { useCallback, useState } from 'react';
import { Connection } from '@xyflow/react';

type FlowCanvasMeta = Meta<typeof Flow.Canvas>;
type FlowCanvasStory = StoryObj<typeof Flow.Canvas>;

const meta: FlowCanvasMeta = {
  title: 'components/Flow',
  component: Flow.Canvas,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

const initialNodes: FlowNode[] = [
  {
    id: '1',
    type: 'input',
    data: { label: 'Start', icon: '🚀', description: 'Begin workflow' },
    position: { x: 250, y: 0 },
  },
  {
    id: '2',
    data: { label: 'Process Data', icon: '⚙️', description: 'Transform input' },
    position: { x: 250, y: 100 },
  },
  {
    id: '3',
    data: { label: 'Validate', icon: '✓', description: 'Check quality' },
    position: { x: 100, y: 200 },
  },
  {
    id: '4',
    data: { label: 'Store', icon: '💾', description: 'Save results' },
    position: { x: 400, y: 200 },
  },
  {
    id: '5',
    type: 'output',
    data: { label: 'End', icon: '🏁', description: 'Complete workflow' },
    position: { x: 250, y: 300 },
  },
];

const initialEdges: FlowEdge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', label: 'Check' },
  { id: 'e2-4', source: '2', target: '4', label: 'Store' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-5', source: '4', target: '5' },
];

export const Default: FlowCanvasStory = {
  args: {
    nodes: initialNodes,
    edges: initialEdges,
    showControls: true,
    showBackground: true,
    fitView: true,
    height: '600px',
  },
  render: (args) => {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Flow Diagram</h2>
        <Flow.Canvas {...args} />
      </div>
    );
  },
};

export const WithMiniMap: FlowCanvasStory = {
  args: {
    nodes: initialNodes,
    edges: initialEdges,
    showControls: true,
    showBackground: true,
    showMiniMap: true,
    fitView: true,
    height: '600px',
  },
  render: (args) => {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Flow with MiniMap</h2>
        <Flow.Canvas {...args} />
      </div>
    );
  },
};

export const Interactive: FlowCanvasStory = {
  render: () => {
    const [nodes, setNodes] = useState<FlowNode[]>(initialNodes);
    const [edges, setEdges] = useState<FlowEdge[]>(initialEdges);

    const handleConnect = useCallback((connection: Connection) => {
      // Validate connection has source and target
      if (!connection.source || !connection.target) {
        return;
      }
      
      const newEdge: FlowEdge = {
        id: `e${connection.source}-${connection.target}`,
        source: connection.source,
        target: connection.target,
        animated: true,
      };
      setEdges((eds) => [...eds, newEdge]);
    }, []);

    const handleNodeClick = useCallback((_event: React.MouseEvent, node: FlowNode) => {
      console.log('Node clicked:', node);
      alert(`Clicked node: ${node.data.label}`);
    }, []);

    return (
      <div className="p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">Interactive Flow</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Try dragging nodes, connecting them, and clicking on elements!
          </p>
        </div>
        <Flow.Canvas
          nodes={nodes}
          edges={edges}
          onConnect={handleConnect}
          onNodeClick={handleNodeClick}
          showControls
          showBackground
          showMiniMap
          fitView
          height="600px"
        />
      </div>
    );
  },
};

export const SimpleWorkflow: FlowCanvasStory = {
  args: {
    nodes: [
      {
        id: '1',
        data: { label: 'Input' },
        position: { x: 0, y: 0 },
      },
      {
        id: '2',
        data: { label: 'Process' },
        position: { x: 200, y: 0 },
      },
      {
        id: '3',
        data: { label: 'Output' },
        position: { x: 400, y: 0 },
      },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2' },
      { id: 'e2-3', source: '2', target: '3' },
    ],
    showControls: true,
    showBackground: true,
    height: '300px',
  },
  render: (args) => {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Simple Linear Workflow</h2>
        <Flow.Canvas {...args} />
      </div>
    );
  },
};
