# Plan: Build Multi-View Calendar with Kanban Integration

This plan outlines the implementation of a comprehensive Calendar component for the VDaily UI library, featuring multiple views, drag-and-drop support, and integration with the existing Kanban board.

## Phase 1: Foundation & Types

1.  **Define Types and Interfaces**: Create `Calendar.types.ts` defining `CalendarView`, `CalendarEvent`, `CalendarResource`, and component props.
2.  **Date Utilities**: Identify or create necessary date calculation utilities (using `date-fns` already in project).

## Phase 2: Core Components & Layout

1.  **Main Calendar Container**: `Calendar.tsx` to manage state (current view, current date, events).
2.  **Calendar Header**: `CalendarHeader.tsx` for navigation (Prev/Next/Today) and view switching.
3.  **View Sub-components**:
    - `MonthView.tsx`: Standard 7x5 or 7x6 grid.
    - `WeekView.tsx`: 7-column time grid.
    - `DayView.tsx`: 1-column time grid.
    - `AgendaView.tsx`: List of events grouped by date.
    - `ResourceView.tsx`: Gantt-style view with resources on Y-axis and time on X-axis.

## Phase 3: Drag & Drop Integration

1.  **Draggable Events**: Use `@dnd-kit` to make events draggable within the calendar views.
2.  **Droppable Slots**: Implement drop zones in grid cells and time slots.
3.  **Kanban Integration**:
    - Allow `KanbanCard` to be recognized as a draggable item compatible with `Calendar`.
    - Ensure `Calendar` can handle drops from external `DndContext` or share a common root context.
    - Update event dates/resources upon drop.

## Phase 4: Refinement & Documentation

1.  **Styling**: Use Tailwind CSS, following project conventions (`cn()` utility, responsive design).
2.  **Storybook**: Create stories for various views and drag-and-drop scenarios.
3.  **Unit Tests**: Write tests for date navigation and event placement logic using Vitest.
4.  **Exports**: Export components in `packages/ui/src/components/index.ts` and sync via `pnpm sync:shadcn`.

## Design Considerations

- **Accessibility**: Ensure keyboard navigation and proper ARIA labels.
- **Performance**: Optimize large event lists using `react-virtualized` if necessary (already in project).
- **Customizability**: Provide render props for events and resources.

## Questions for User

1. Do you prefer a specific library for the Gantt Chart part of the Resource View, or should I implement a simplified version from scratch?
2. Should the Kanban-to-Calendar drag-and-drop work by dragging onto a specific date, or should it open a modal to confirm details?
3. For the Resource View, what specific "resources" are you planning to track (people, equipment, rooms, etc.)?
