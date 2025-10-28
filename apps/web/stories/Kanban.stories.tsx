import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { Kanban, KanbanColumn as KanbanColumnType, CardMoveEvent } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Kanban.Board>;
type ComponentStory = StoryObj<typeof Kanban.Board>;

const meta: ComponentMeta = {
  title: 'UI/Kanban',
  component: Kanban.Board,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

// Sample data for stories
const sampleColumns: KanbanColumnType[] = [
  {
    id: 'todo',
    title: '📝 To Do',
    cards: [
      {
        id: '1',
        title: 'Design new landing page',
        description: 'Create wireframes and mockups for the new landing page',
      },
      {
        id: '2',
        title: 'Set up CI/CD pipeline',
        description: 'Configure automated testing and deployment',
      },
      {
        id: '3',
        title: 'Write API documentation',
        description: 'Document all REST API endpoints',
      },
    ],
    color: '#3B82F6',
  },
  {
    id: 'in-progress',
    title: '🚀 In Progress',
    cards: [
      {
        id: '4',
        title: 'Implement authentication',
        description: 'Add JWT-based authentication system',
      },
      {
        id: '5',
        title: 'Update user dashboard',
        description: 'Redesign the user dashboard with new metrics',
      },
    ],
    maxCards: 3,
    color: '#F59E0B',
  },
  {
    id: 'review',
    title: '👀 Review',
    cards: [
      {
        id: '6',
        title: 'Fix responsive issues',
        description: 'Address mobile layout problems',
      },
    ],
    color: '#8B5CF6',
  },
  {
    id: 'done',
    title: '✅ Done',
    cards: [
      {
        id: '7',
        title: 'Database migration',
        description: 'Successfully migrated to PostgreSQL',
      },
      {
        id: '8',
        title: 'Setup monitoring',
        description: 'Configured application monitoring with Grafana',
      },
    ],
    color: '#10B981',
  },
];

// Basic story with static data
export const Default: ComponentStory = {
  args: {
    columns: sampleColumns,
    onCardMove: (event: CardMoveEvent) => {
      console.log('Card moved:', event);
    },
    onCardClick: (card, columnId) => {
      console.log('Card clicked:', card, 'in column:', columnId);
    },
  },
};

// Interactive story with state management
export const Interactive: ComponentStory = {
  render: () => {
    const [columns, setColumns] = useState<KanbanColumnType[]>(sampleColumns);

    const handleCardMove = (event: CardMoveEvent) => {
      console.log('Card moved:', event);
      // State is already updated by the component
    };

    const handleCardClick = (card: any, columnId: string) => {
      alert(`Clicked: ${card.title}\nColumn: ${columnId}`);
    };

    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-2xl font-bold">Interactive Kanban Board</h2>
          <p className="mb-6 text-gray-600">
            Drag and drop cards between columns. Click on cards to see details.
          </p>
          <Kanban.Board
            columns={columns}
            onCardMove={handleCardMove}
            onCardClick={handleCardClick}
          />
        </div>
      </div>
    );
  },
};

// Custom card rendering
export const CustomCards: ComponentStory = {
  render: () => {
    const columnsWithPriority: KanbanColumnType[] = sampleColumns.map((col) => ({
      ...col,
      cards: col.cards.map((card) => ({
        ...card,
        data: {
          priority: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)],
          tags: ['frontend', 'backend', 'design', 'bug'][Math.floor(Math.random() * 4)],
        },
      })),
    }));

    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-2xl font-bold">Kanban with Custom Cards</h2>
          <Kanban.Board
            columns={columnsWithPriority}
            renderCard={(card, columnId) => (
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-gray-900">{card.title}</h4>
                  {card.data?.priority && (
                    <span
                      className={`rounded px-2 py-1 text-xs font-medium ${
                        card.data.priority === 'high'
                          ? 'bg-red-100 text-red-700'
                          : card.data.priority === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {card.data.priority}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600">{card.description}</p>
                {card.data?.tags && (
                  <div className="flex flex-wrap gap-1">
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">
                      {card.data.tags}
                    </span>
                  </div>
                )}
              </div>
            )}
          />
        </div>
      </div>
    );
  },
};

// Custom column headers
export const CustomColumnHeaders: ComponentStory = {
  render: () => {
    const [columns, setColumns] = useState<KanbanColumnType[]>(sampleColumns);

    const addCard = (columnId: string) => {
      setColumns((prev) =>
        prev.map((col) => {
          if (col.id === columnId) {
            const newCard = {
              id: `${Date.now()}`,
              title: `New Task ${col.cards.length + 1}`,
              description: 'Task description',
            };
            return { ...col, cards: [...col.cards, newCard] };
          }
          return col;
        }),
      );
    };

    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-2xl font-bold">Kanban with Custom Headers</h2>
          <Kanban.Board
            columns={columns}
            renderColumnHeader={(column) => (
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">{column.title}</h3>
                  <span className="text-xs text-gray-500">{column.cards.length} tasks</span>
                </div>
                <button
                  onClick={() => addCard(column.id)}
                  className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
                >
                  + Add
                </button>
              </div>
            )}
          />
        </div>
      </div>
    );
  },
};

// Simple board with minimal data
export const SimpleBoard: ComponentStory = {
  args: {
    columns: [
      {
        id: 'todo',
        title: 'To Do',
        cards: [
          { id: '1', title: 'Task 1' },
          { id: '2', title: 'Task 2' },
        ],
      },
      {
        id: 'doing',
        title: 'Doing',
        cards: [{ id: '3', title: 'Task 3' }],
      },
      {
        id: 'done',
        title: 'Done',
        cards: [],
      },
    ],
  },
};

// Board with max card limits
export const WithMaxCardLimits: ComponentStory = {
  render: () => (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-2xl font-bold">Kanban with Max Card Limits</h2>
        <p className="mb-6 text-gray-600">
          The "In Progress" column has a maximum of 2 cards. Try moving more cards there!
        </p>
        <Kanban.Board
          columns={[
            {
              id: 'backlog',
              title: 'Backlog',
              cards: [
                { id: '1', title: 'Task 1', description: 'First task' },
                { id: '2', title: 'Task 2', description: 'Second task' },
                { id: '3', title: 'Task 3', description: 'Third task' },
                { id: '4', title: 'Task 4', description: 'Fourth task' },
              ],
            },
            {
              id: 'in-progress',
              title: 'In Progress',
              maxCards: 2,
              cards: [{ id: '5', title: 'Task 5', description: 'In progress task' }],
              color: '#F59E0B',
            },
            {
              id: 'done',
              title: 'Done',
              cards: [],
              color: '#10B981',
            },
          ]}
        />
      </div>
    </div>
  ),
};

// Disabled board (no drag and drop)
export const Disabled: ComponentStory = {
  args: {
    columns: sampleColumns,
    disabled: true,
  },
};

// Without animations
export const WithoutAnimations: ComponentStory = {
  args: {
    columns: sampleColumns,
    animated: false,
  },
};

// Hide card count
export const HideCardCount: ComponentStory = {
  args: {
    columns: sampleColumns,
    showCardCount: false,
  },
};

// Empty board
export const EmptyBoard: ComponentStory = {
  args: {
    columns: [
      {
        id: 'todo',
        title: 'To Do',
        cards: [],
      },
      {
        id: 'in-progress',
        title: 'In Progress',
        cards: [],
      },
      {
        id: 'done',
        title: 'Done',
        cards: [],
      },
    ],
  },
};

// Bug tracker example
export const BugTracker: ComponentStory = {
  render: () => (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-2xl font-bold">Bug Tracker</h2>
        <Kanban.Board
          columns={[
            {
              id: 'new',
              title: '🐛 New Bugs',
              cards: [
                {
                  id: 'bug-1',
                  title: 'Login button not working',
                  description: 'Users cannot click the login button on mobile',
                  data: { severity: 'critical', reporter: 'user@example.com' },
                },
                {
                  id: 'bug-2',
                  title: 'Incorrect date formatting',
                  description: 'Dates show in wrong format in reports',
                  data: { severity: 'minor', reporter: 'admin@example.com' },
                },
              ],
              color: '#EF4444',
            },
            {
              id: 'investigating',
              title: '🔍 Investigating',
              cards: [
                {
                  id: 'bug-3',
                  title: 'Performance issue on dashboard',
                  description: 'Dashboard loads slowly with large datasets',
                  data: { severity: 'major', reporter: 'qa@example.com' },
                },
              ],
              color: '#F59E0B',
            },
            {
              id: 'fixing',
              title: '🔧 Fixing',
              maxCards: 2,
              cards: [
                {
                  id: 'bug-4',
                  title: 'CSV export broken',
                  description: 'Export feature not generating correct CSV',
                  data: { severity: 'major', reporter: 'user@example.com' },
                },
              ],
              color: '#3B82F6',
            },
            {
              id: 'resolved',
              title: '✅ Resolved',
              cards: [
                {
                  id: 'bug-5',
                  title: 'Email notifications not sent',
                  description: 'Fixed notification service configuration',
                  data: { severity: 'critical', reporter: 'support@example.com' },
                },
              ],
              color: '#10B981',
            },
          ]}
          renderCard={(card) => (
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <h4 className="text-sm font-semibold text-gray-900">{card.title}</h4>
                {card.data?.severity && (
                  <span
                    className={`rounded px-2 py-1 text-xs font-bold uppercase ${
                      card.data.severity === 'critical'
                        ? 'bg-red-100 text-red-800'
                        : card.data.severity === 'major'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {card.data.severity}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-600">{card.description}</p>
              {card.data?.reporter && (
                <p className="text-xs text-gray-500">Reporter: {card.data.reporter}</p>
              )}
            </div>
          )}
        />
      </div>
    </div>
  ),
};
