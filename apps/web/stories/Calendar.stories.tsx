import type { Meta, StoryObj } from '@storybook/nextjs';
import { Calendar } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Calendar>;
type ComponentStory = StoryObj<typeof Calendar>;

const meta: ComponentMeta = {
  title: 'UI/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  argTypes: {
    onEventClick: { action: 'eventClicked' },
    onEventDrop: { action: 'eventDropped' },
    onSelectSlot: { action: 'slotSelected' },
  },
};

export default meta;

const now = new Date();
const getDay = (offset: number) => {
  const d = new Date(now);
  d.setDate(now.getDate() + offset);
  return d;
};

const setTime = (date: Date, hours: number, minutes: number = 0) => {
  const d = new Date(date);
  d.setHours(hours, minutes, 0, 0);
  return d;
};

const mockEvents = [
  {
    id: '1',
    title: 'Team Meeting',
    start: setTime(now, 10),
    end: setTime(now, 11),
    description: 'Weekly sync with the engineering team',
    color: '#3b82f6',
    resourceId: 'room-a',
  },
  {
    id: '2',
    title: 'Project Launch',
    start: setTime(getDay(-1), 9),
    end: setTime(getDay(1), 18),
    description: 'Big launch event spanning 3 days',
    color: '#ef4444',
    resourceId: 'room-b',
  },
  {
    id: '3',
    title: 'Client Workshop',
    start: setTime(getDay(1), 14),
    end: setTime(getDay(1), 16),
    description: 'Requirements gathering with Client X',
    color: '#10b981',
    resourceId: 'person-1',
  },
  {
    id: '4',
    title: 'Lunch Break',
    start: setTime(now, 12),
    end: setTime(now, 13),
    color: '#f59e0b',
    resourceId: 'person-1',
  },
  {
    id: '5',
    title: 'Deep Work',
    start: setTime(getDay(2), 9),
    end: setTime(getDay(2), 12),
    color: '#8b5cf6',
    resourceId: 'room-a',
  },
];

const mockResources = [
  { id: 'room-a', title: 'Conference Room A' },
  { id: 'room-b', title: 'Meeting Room B' },
  { id: 'person-1', title: 'John Doe' },
];

export const Month: ComponentStory = {
  args: {
    events: mockEvents,
    defaultView: 'month',
    defaultDate: now,
  },
};

export const Week: ComponentStory = {
  args: {
    events: mockEvents,
    defaultView: 'week',
    defaultDate: now,
  },
};

export const Day: ComponentStory = {
  args: {
    events: mockEvents,
    defaultView: 'day',
    defaultDate: now,
  },
};

export const Agenda: ComponentStory = {
  args: {
    events: mockEvents,
    defaultView: 'agenda',
    defaultDate: now,
  },
};

export const Resource: ComponentStory = {
  args: {
    events: mockEvents,
    resources: mockResources,
    defaultView: 'resource',
    defaultDate: now,
  },
};

export const Interactive: ComponentStory = {
  args: {
    events: mockEvents,
    defaultView: 'week',
    defaultDate: now,
    onEventClick: (event) => console.log('Event clicked:', event),
    onEventDrop: (event, start, end) => console.log('Event dropped:', event, { start, end }),
    onSelectSlot: (start, end) => console.log('Slot selected:', { start, end }),
  },
};
